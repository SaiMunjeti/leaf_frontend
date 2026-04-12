import os
import cv2
import numpy as np
from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from .database import init_db
from .models import Prediction, PredictionResponse
from .ml.engine import VitModel, get_disease_details
import time
from contextlib import asynccontextmanager
from dotenv import load_dotenv

# REST Mode for Python 3.8 compatibility
# Load environment variables (API keys, etc.)
load_dotenv()

# ── Face detector for human image filtering ──────────────────────────────────
_cascade_path = os.path.join(cv2.data.haarcascades, "haarcascade_frontalface_default.xml")
face_cascade = cv2.CascadeClassifier(_cascade_path)
if face_cascade.empty():
    print(f"⚠️ Warning: Could not load face cascade from {_cascade_path}. Human detector is disabled.")

# ── Confidence thresholds ────────────────────────────────────────────────────
# Tuned for ViT-Base on real-world leaf images:
#   < REJECT  → image is not a recognisable plant leaf
#   < WARN    → leaf recognised but prediction is uncertain
#   ≥ WARN    → trusted prediction, show full disease details
CONFIDENCE_REJECT = 0.20   # below this → "Not a Leaf"
CONFIDENCE_WARN   = 0.55   # below this → "Uncertain / Low Confidence"


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Startup: Stage-by-stage initialization with robust logging."""
    print("\n🚀 [System Startup] Initializing PlantScan A.I. System...")
    
    # ── Stage 1: Database ──
    try:
        print("📁 [1/3] Connecting to MongoDB...")
        await init_db()
        print("✅ [1/3] MongoDB Connected.")
    except Exception as e:
        print(f"❌ [1/3] MongoDB Connection Failed: {e}")
        # We continue so the health check/API can at least report errors
    
    # ── Stage 2: ML Model ──
    try:
        print("🌿 [2/3] Loading Vision Transformer (ViT-Base)... This may take a moment.")
        app.state.model = VitModel()
        print("✅ [2/3] ML Model Ready.")
    except Exception as e:
        print(f"❌ [2/3] ML Model Loading Failed: {e}")
        app.state.model = None

    
    print("✨ [System Startup] All stages processed. Server is listening.\n")

# Note: /chat route removed – chatbot feature disabled
    yield
    # Shutdown (nothing extra needed)


app = FastAPI(
    title="PlantScan A.I. — Plant Disease Detection API (ViT-Base)",
    description="Vision Transformer-based plant disease detection across 38 PlantVillage classes.",
    version="2.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


# ── Helper: blur detection ────────────────────────────────────────────────────
def is_image_blurry(image_bytes: bytes, threshold: float = 12.0) -> bool:
    """
    Returns True if the image Laplacian variance is below *threshold*.
    Threshold is intentionally lenient (12.0) so slightly soft field photos
    are still accepted — only genuinely blurry/out-of-focus shots are rejected.
    """
    nparr = np.frombuffer(image_bytes, np.uint8)
    img = cv2.imdecode(nparr, cv2.IMREAD_GRAYSCALE)
    if img is None:
        return True
    laplacian_var = cv2.Laplacian(img, cv2.CV_64F).var()
    print(f"[Validation] Laplacian variance: {laplacian_var:.2f} (threshold: {threshold})")
    return laplacian_var < threshold


# ── Helper: human face detection ─────────────────────────────────────────────
def contains_human(image_bytes: bytes) -> bool:
    """
    Returns True if a human face occupying ≥ 1 % of the frame is detected.
    """
    nparr = np.frombuffer(image_bytes, np.uint8)
    img = cv2.imdecode(nparr, cv2.IMREAD_COLOR)
    if img is None:
        return False
    gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
    img_h, img_w = gray.shape[:2]
    img_area = img_h * img_w

    faces = face_cascade.detectMultiScale(
        gray, scaleFactor=1.1, minNeighbors=4, minSize=(30, 30)
    )
    for (x, y, w, h) in faces:
        if (w * h) / img_area >= 0.01:
            return True
    return False


# ── Routes ───────────────────────────────────────────────────────────────────
@app.get("/")
async def root():
    return {
        "message": "PlantScan A.I. API is running",
        "model": "ViT-Base",
        "version": "2.0.0",
        "status": "online"
    }


@app.get("/health")
async def health():
    """Diagnostic endpoint to check component status."""
    return {
        "server": "online",
        "database": "connected" if os.getenv("MONGODB_URI") else "unknown",
        "ml_model": "loaded" if hasattr(app.state, 'model') and app.state.model else "error/loading",
    }




@app.post("/predict", response_model=PredictionResponse)
async def predict(file: UploadFile = File(...)):
    try:
        start_time = time.time()
        image_bytes = await file.read()

        # ── 1. File-size guard ────────────────────────────────────────────────
        if len(image_bytes) > 10 * 1024 * 1024:
            raise HTTPException(status_code=400, detail="File too large. Maximum 10 MB.")

        # ── 2. Quality & Content Validation ──────────────────────────────────
        if is_image_blurry(image_bytes):
            return {
                "status": "error",
                "plant": "Unknown",
                "health_status": "Invalid",
                "disease_name": "Blurry Image",
                "description": "The uploaded image is too blurry for accurate analysis. Clear, focused images yield the best results.",
                "solution": [
                    "Hold the camera steady while taking the photo.",
                    "Ensure the leaf fills most of the frame.",
                    "Take the photo in good natural lighting.",
                    "Use your phone camera's tap-to-focus feature on the leaf.",
                ],
                "confidence": None,
            }

        if contains_human(image_bytes):
            return {
                "status": "error",
                "plant": "Unknown",
                "health_status": "Invalid",
                "disease_name": "Not a Leaf",
                "description": "The uploaded image appears to contain a human face. Please photograph a plant leaf instead.",
                "solution": [
                    "Upload a clear, close-up photo of a plant leaf.",
                    "Ensure no people or faces appear in the frame.",
                ],
                "confidence": None,
            }

        # ── 4. ML Inference & Processing ───────────────────────────────────────
        # 4a. Predict using the Vision Transformer (ViT-Base) model
        label, confidence, top5 = app.state.model.predict(image_bytes)
        
        # 4b. Measure performance
        elapsed = time.time() - start_time
        print(f"✨ [Inference] Label: {label} | Confidence: {confidence*100:.2f}% | Time: {elapsed:.2f}s")

        # 4c. Confidence-based logical routing
        if confidence < CONFIDENCE_REJECT:
            details = {
                "plant": "Unknown",
                "status": "Invalid",
                "disease_name": "Not a Leaf",
                "description": (
                    "The AI is highly uncertain about this image. "
                    "It does not appear to contain a recognisable plant leaf from the 14 supported species."
                ),
                "solution": [
                    "Upload a clear close-up of one of the 14 supported crop leaves.",
                    "Ensure the leaf fills most of the frame.",
                    "Supported crops: Apple/Blueberry/Cherry/Corn/Grape/Orange/Peach/Pepper/Potato/Raspberry/Soybean/Squash/Strawberry/Tomato."
                ],
            }
        elif confidence < CONFIDENCE_WARN:
            details = {
                "plant": "Unknown",
                "status": "Uncertain",
                "disease_name": "Unrecognized or Healthy Leaf",
                "description": (
                    "The AI model is not fully confident in this diagnosis. "
                    "The leaf might belong to an unsupported species or be healthy with no clear symptoms."
                ),
                "solution": [
                    "Ensure the photo is sharp and focused strictly on the leaf.",
                    "Take a closer picture of any visible spots or discolouration.",
                    "The plant species may not be among the 14 crops supported by the current V-2.0.0 model."
                ],
            }
        else:
            # High-confidence prediction → fetch full details from the database
            details = get_disease_details(label)

        # ── 5. Perspective Recording (MongoDB) ────────────────────────────────
        prediction_record = Prediction(
            image_name=file.filename,
            plant_type=details["plant"],
            health_status=details["status"],
            disease_name=details["disease_name"],
            description=details["description"],
            solution=details["solution"],
            confidence=float(f"{confidence:.4f}"),
        )
        await prediction_record.insert()

        # ── 6. Return Response ────────────────────────────────────────────────
        return {
            "status": "success",
            "plant": details["plant"],
            "health_status": details["status"],
            "disease_name": details["disease_name"],
            "description": details["description"],
            "solution": details["solution"],
            "confidence": float(f"{(confidence * 100):.1f}"),
        }

    except HTTPException:
        # Re-raise HTTPExceptions as-is
        raise
    except Exception as exc:
        print(f"❌ [Error] Request failed: {exc}")
        import traceback
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=f"Request failed: {str(exc)}")


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=int(os.getenv("PORT", 8000)))
