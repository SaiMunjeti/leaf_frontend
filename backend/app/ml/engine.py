import torch
from transformers import ViTForImageClassification, ViTImageProcessor
from PIL import Image
import io

# ========================================================================================
# PlantVillage 38-class label mapping
# Standard alphabetical ordering used by PyTorch ImageFolder when loading PlantVillage.
# This matches the training order of ahmed792002/vit-plant-classification (Kaggle-trained).
# Verified against the standard PlantVillage dataset folder structure.
# ========================================================================================
PLANTVILLAGE_LABELS = {
    0:  "Apple___Apple_scab",
    1:  "Apple___Black_rot",
    2:  "Apple___Cedar_apple_rust",
    3:  "Apple___healthy",
    4:  "Blueberry___healthy",
    5:  "Cherry_(including_sour)___Powdery_mildew",
    6:  "Cherry_(including_sour)___healthy",
    7:  "Corn_(maize)___Cercospora_leaf_spot_Gray_leaf_spot",
    8:  "Corn_(maize)___Common_rust_",
    9:  "Corn_(maize)___Northern_Leaf_Blight",
    10: "Corn_(maize)___healthy",
    11: "Grape___Black_rot",
    12: "Grape___Esca_(Black_Measles)",
    13: "Grape___Leaf_blight_(Isariopsis_Leaf_Spot)",
    14: "Grape___healthy",
    15: "Orange___Haunglongbing_(Citrus_greening)",
    16: "Peach___Bacterial_spot",
    17: "Peach___healthy",
    18: "Pepper,_bell___Bacterial_spot",
    19: "Pepper,_bell___healthy",
    20: "Potato___Early_blight",
    21: "Potato___Late_blight",
    22: "Potato___healthy",
    23: "Raspberry___healthy",
    24: "Soybean___healthy",
    25: "Squash___Powdery_mildew",
    26: "Strawberry___Leaf_scorch",
    27: "Strawberry___healthy",
    28: "Tomato___Bacterial_spot",
    29: "Tomato___Early_blight",
    30: "Tomato___Late_blight",
    31: "Tomato___Leaf_Mold",
    32: "Tomato___Septoria_leaf_spot",
    33: "Tomato___Spider_mites_Two-spotted_spider_mite",
    34: "Tomato___Target_Spot",
    35: "Tomato___Tomato_Yellow_Leaf_Curl_Virus",
    36: "Tomato___Tomato_mosaic_virus",
    37: "Tomato___healthy",
}


class VitModel:
    """
    Vision Transformer (ViT-Base) model for plant disease classification.
    Architecture: google/vit-base-patch16-224 (12 heads, 12 layers, 768 hidden size)
    Fine-tuned on the full PlantVillage dataset (38 classes, 14 crop species).
    The model is loaded from HuggingFace Hub and the label mapping is set to the 
    standard PlantVillage alphabetical ordering (matches training ordering).
    """

    def __init__(self, model_name="ahmed792002/vit-plant-classification"):
        print(f"🌿 Loading Vision Transformer (ViT-Base) from: {model_name}")
        self.processor = ViTImageProcessor.from_pretrained(model_name)
        self.model = ViTForImageClassification.from_pretrained(model_name)
        self.model.eval()

        # Set the correct PlantVillage label mapping.
        # The model was trained on Kaggle using torch ImageFolder which sorts
        # class folders alphabetically — matching PLANTVILLAGE_LABELS exactly.
        self.model.config.id2label = PLANTVILLAGE_LABELS
        self.model.config.label2id = {v: k for k, v in PLANTVILLAGE_LABELS.items()}

        num_classes = self.model.config.num_labels
        print(f"✅ ViT-Base loaded — {num_classes} classes | Architecture: vit-base-patch16-224")
        print(f"   Hidden size: {self.model.config.hidden_size} | Layers: {self.model.config.num_hidden_layers} | Heads: {self.model.config.num_attention_heads}")

    def predict(self, image_bytes):
        """
        Run inference on image bytes.
        Returns: (label: str, confidence: float, top3: list of (label, confidence))
        """
        image = Image.open(io.BytesIO(image_bytes)).convert("RGB")

        inputs = self.processor(images=image, return_tensors="pt")

        with torch.no_grad():
            outputs = self.model(**inputs)
            logits = outputs.logits

        probs = torch.softmax(logits, dim=-1)[0]
        predicted_class_idx = probs.argmax(-1).item()
        confidence = probs[predicted_class_idx].item()
        label = PLANTVILLAGE_LABELS.get(predicted_class_idx, f"Unknown_{predicted_class_idx}")

        # Log top-5 predictions for debugging
        top5 = probs.topk(5)
        print(f"\n📊 Top-5 Predictions:")
        top5_results = []
        for i in range(5):
            idx = top5.indices[i].item()
            prob = top5.values[i].item()
            lbl = PLANTVILLAGE_LABELS.get(idx, f"Unknown_{idx}")
            print(f"  #{i+1}: {lbl} → {prob*100:.2f}%")
            top5_results.append((lbl, prob))

        return label, confidence, top5_results


# ========================================================================================
# Comprehensive Disease Database — All 38 PlantVillage classes
# ========================================================================================
DISEASE_DATA = {
    # ─── APPLE ───
    "Apple___Apple_scab": {
        "description": "Apple scab is caused by the fungus Venturia inaequalis. It produces dark, olive-colored velvety spots on leaves and fruit, leading to defoliation and poor fruit quality.",
        "solution": ["Rake and destroy fallen infected leaves", "Apply fungicide (captan or myclobutanil) at bud break", "Prune trees for better light and air circulation", "Plant scab-resistant apple varieties"]
    },
    "Apple___Black_rot": {
        "description": "Black rot is caused by the fungus Botryosphaeria obtusa. It creates purple-rimmed spots on leaves (frogeye leaf spot) and causes progressive rotting of fruit.",
        "solution": ["Prune out dead or cankered wood", "Remove mummified fruit from the tree and ground", "Apply sulfur or captan during growing season", "Maintain good sanitation around the orchard"]
    },
    "Apple___Cedar_apple_rust": {
        "description": "Cedar apple rust is caused by the fungus Gymnosporangium juniperi-virginianae. It produces bright orange-yellow spots on the upper leaf surface with tube-like structures underneath.",
        "solution": ["Remove nearby juniper/cedar trees if possible", "Apply fungicide (myclobutanil) when flower buds show color", "Plant resistant apple varieties", "Monitor for early symptoms in spring"]
    },
    "Apple___healthy": {
        "description": "The apple leaf appears healthy with no visible signs of disease, pests, or stress.",
        "solution": ["Continue regular watering and fertilization schedule", "Monitor regularly for early disease signs", "Prune annually for good air circulation", "Maintain proper soil pH (6.0–7.0)"]
    },
    # ─── BLUEBERRY ───
    "Blueberry___healthy": {
        "description": "The blueberry plant appears healthy with vibrant foliage and no signs of disease.",
        "solution": ["Maintain acidic soil pH (4.5–5.5)", "Water consistently to keep soil moist but not waterlogged", "Apply mulch to conserve moisture and suppress weeds", "Fertilize with acid-forming fertilizer in spring"]
    },
    # ─── CHERRY ───
    "Cherry_(including_sour)___Powdery_mildew": {
        "description": "Powdery mildew in cherry is caused by Podosphaera clandestina. It appears as white powdery patches on leaves, shoots, and sometimes fruit, causing distortion and reduced vigor.",
        "solution": ["Improve air circulation by pruning", "Apply sulfur-based or potassium bicarbonate fungicides", "Water at the base of the plant to keep foliage dry", "Remove and destroy infected shoots"]
    },
    "Cherry_(including_sour)___healthy": {
        "description": "The cherry leaf appears healthy with no visible signs of powdery mildew or other diseases.",
        "solution": ["Prune annually to maintain canopy airflow", "Monitor for aphids and mites in spring", "Fertilize in early spring before blooming", "Water deeply but infrequently"]
    },
    # ─── CORN (MAIZE) ───
    "Corn_(maize)___Cercospora_leaf_spot_Gray_leaf_spot": {
        "description": "Gray leaf spot is caused by the fungus Cercospora zeae-maydis. It produces rectangular, grayish-tan lesions bounded by leaf veins, and can cause significant yield loss.",
        "solution": ["Rotate crops away from corn for 1–2 years", "Use resistant corn hybrids", "Apply foliar fungicides (strobilurins) at first sign of disease", "Tillage to bury infected crop residue"]
    },
    "Corn_(maize)___Common_rust_": {
        "description": "Common rust is caused by Puccinia sorghi. It produces small, oval, reddish-brown to cinnamon-brown powdery pustules on both leaf surfaces.",
        "solution": ["Plant rust-resistant corn hybrids", "Apply foliar fungicides if infection is severe before tasseling", "Monitor fields regularly during the growing season", "Avoid late planting which increases rust risk"]
    },
    "Corn_(maize)___Northern_Leaf_Blight": {
        "description": "Northern Leaf Blight (NLB) is caused by the fungus Exserohilum turcicum. It creates large, elongated cigar-shaped gray-green to tan lesions on leaves.",
        "solution": ["Use resistant corn varieties with Ht genes", "Practice crop rotation with non-host crops", "Apply fungicides (azoxystrobin, propiconazole) preventatively", "Tillage to decompose infected plant debris"]
    },
    "Corn_(maize)___healthy": {
        "description": "The corn/maize leaf is healthy with no visible signs of fungal disease or pest damage.",
        "solution": ["Ensure adequate nitrogen fertilization", "Monitor for European corn borer", "Maintain proper plant spacing for air circulation", "Irrigate consistently during drought stress"]
    },
    # ─── GRAPE ───
    "Grape___Black_rot": {
        "description": "Grape black rot is caused by the fungus Guignardia bidwellii. It produces tan leaf spots with dark borders and causes berries to shrivel into hard, black mummified fruit.",
        "solution": ["Remove and destroy mummified berries and infected canes", "Apply fungicides (mancozeb, myclobutanil) starting at early shoot growth", "Maintain good canopy management for airflow", "Prune and train vines to reduce humidity"]
    },
    "Grape___Esca_(Black_Measles)": {
        "description": "Esca (Black Measles) is a complex trunk disease caused by multiple fungi. It causes interveinal leaf striping, dark spotting on berries, and eventual vine decline.",
        "solution": ["Prune during dry weather to minimize infection", "Remove and destroy severely affected vines", "Protect pruning wounds with wound sealants", "Avoid excessive vine stress through proper irrigation"]
    },
    "Grape___Leaf_blight_(Isariopsis_Leaf_Spot)": {
        "description": "Grape leaf blight is caused by Pseudocercospora vitis (Isariopsis). It produces dark brown spots with lighter centers on leaves, leading to premature defoliation.",
        "solution": ["Apply copper-based fungicides before symptoms appear", "Remove and destroy fallen infected leaves", "Improve vineyard ventilation through proper spacing", "Avoid overhead irrigation"]
    },
    "Grape___healthy": {
        "description": "The grape leaf appears healthy with no signs of fungal disease, virus infection, or pest activity.",
        "solution": ["Maintain proper canopy management with trellising", "Monitor for grape leafhopper and mealybug", "Apply balanced fertilizer based on soil tests", "Irrigate based on soil moisture and weather conditions"]
    },
    # ─── ORANGE ───
    "Orange___Haunglongbing_(Citrus_greening)": {
        "description": "Huanglongbing (HLB) or Citrus Greening is a devastating bacterial disease (Candidatus Liberibacter) spread by the Asian citrus psyllid. It causes yellow mottled leaves, lopsided bitter fruit, and eventual tree death.",
        "solution": ["Control Asian citrus psyllid populations with insecticides", "Remove and destroy infected trees promptly", "Plant certified disease-free nursery stock", "Inspect trees regularly for early symptoms"]
    },
    # ─── PEACH ───
    "Peach___Bacterial_spot": {
        "description": "Bacterial spot of peach is caused by Xanthomonas arboricola pv. pruni. It creates small, dark, water-soaked lesions on leaves that may develop shot-hole appearance, and pitted spots on fruit.",
        "solution": ["Plant resistant peach varieties", "Apply copper sprays during dormant season", "Avoid overhead irrigation", "Prune to improve air circulation in the canopy"]
    },
    "Peach___healthy": {
        "description": "The peach leaf appears healthy with no visible bacterial or fungal lesions.",
        "solution": ["Apply dormant copper sprays as a preventative measure", "Prune annually to maintain open canopy structure", "Monitor for peach leaf curl in spring", "Thin fruit early to improve air circulation"]
    },
    # ─── PEPPER (BELL) ───
    "Pepper,_bell___Bacterial_spot": {
        "description": "Bacterial spot of pepper is caused by Xanthomonas species. It produces small, dark, water-soaked spots on leaves and raised, scab-like lesions on fruit.",
        "solution": ["Use certified disease-free seeds and transplants", "Apply copper-based bactericides preventatively", "Practice crop rotation (2–3 year cycles)", "Avoid working with wet plants to prevent spread"]
    },
    "Pepper,_bell___healthy": {
        "description": "The bell pepper leaf appears healthy with vibrant green color and no disease symptoms.",
        "solution": ["Ensure consistent moisture — avoid drought stress", "Fertilize with balanced NPK and calcium", "Monitor for aphids and spider mites", "Stake plants for support in windy conditions"]
    },
    # ─── POTATO ───
    "Potato___Early_blight": {
        "description": "Early blight is caused by the fungus Alternaria solani. It produces dark brown/black spots with distinctive concentric rings (target-like pattern), typically starting on lower, older leaves.",
        "solution": ["Remove and destroy infected lower leaves immediately", "Apply fungicides (chlorothalonil, mancozeb, or copper-based)", "Improve plant spacing for better airflow", "Practice crop rotation (3–4 year cycles)", "Use certified disease-free seed potatoes"]
    },
    "Potato___Late_blight": {
        "description": "Late blight is a devastating disease caused by the oomycete Phytophthora infestans. It shows rapidly expanding, dark, water-soaked lesions on leaves and stems, often with white fuzzy growth on the underside during humid conditions.",
        "solution": ["Destroy infected plants immediately to prevent spread", "Apply systemic fungicides (metalaxyl, mancozeb) preventatively", "Avoid overhead irrigation — use drip watering", "Harvest tubers in dry conditions", "Plant resistant potato varieties"]
    },
    "Potato___healthy": {
        "description": "The potato leaf appears healthy with no signs of early or late blight infection.",
        "solution": ["Use certified disease-free seed potatoes", "Hill soil around plants to protect tubers from light", "Monitor for Colorado potato beetle", "Water consistently and avoid waterlogging"]
    },
    # ─── RASPBERRY ───
    "Raspberry___healthy": {
        "description": "The raspberry plant appears healthy with no signs of disease or pest damage.",
        "solution": ["Prune out old floricanes after fruiting", "Apply mulch to retain moisture and control weeds", "Monitor for raspberry cane borer", "Fertilize in early spring with balanced fertilizer"]
    },
    # ─── SOYBEAN ───
    "Soybean___healthy": {
        "description": "The soybean plant appears healthy with no visible signs of disease.",
        "solution": ["Rotate with corn or other non-legume crops", "Monitor for soybean aphid populations", "Apply inoculant to seed for nitrogen fixation", "Scout regularly for sudden death syndrome symptoms"]
    },
    # ─── SQUASH ───
    "Squash___Powdery_mildew": {
        "description": "Powdery mildew on squash is caused by Podosphaera xanthii or Erysiphe cichoracearum. It creates white, powdery fungal growth on leaf surfaces, reducing photosynthesis and yield.",
        "solution": ["Apply sulfur or potassium bicarbonate fungicides", "Use resistant squash varieties", "Space plants appropriately for air circulation", "Remove severely infected leaves", "Avoid overhead watering"]
    },
    # ─── STRAWBERRY ───
    "Strawberry___Leaf_scorch": {
        "description": "Strawberry leaf scorch is caused by the fungus Diplocarpon earlianum. It produces irregular, dark purple to black spots that merge, giving the leaf a 'scorched' appearance.",
        "solution": ["Remove and destroy infected leaves", "Apply fungicides (captan, thiram) during bloom", "Renovate strawberry beds after harvest", "Use resistant strawberry cultivars", "Ensure good air circulation between plants"]
    },
    "Strawberry___healthy": {
        "description": "The strawberry plant appears healthy with no signs of leaf scorch or other fungal diseases.",
        "solution": ["Renovate beds after harvest to remove old foliage", "Apply straw mulch to keep fruit off soil", "Monitor for spider mites in dry conditions", "Fertilize with a balanced fertilizer in early spring"]
    },
    # ─── TOMATO ───
    "Tomato___Bacterial_spot": {
        "description": "Bacterial spot is caused by Xanthomonas species. It produces small, dark, raised spots on leaves, stems, and fruit, leading to defoliation and sunscalded fruit.",
        "solution": ["Use certified disease-free seed and transplants", "Apply copper-based bactericides preventatively", "Practice crop rotation with non-solanaceous crops", "Avoid overhead irrigation and working with wet plants"]
    },
    "Tomato___Early_blight": {
        "description": "Early blight is caused by Alternaria solani. It creates dark spots with concentric rings (target spots) on lower leaves, progressing upward. Can cause significant defoliation.",
        "solution": ["Prune lower branches to prevent soil splash", "Apply fungicides (chlorothalonil, copper) at first sign", "Mulch around the base to reduce soil contact", "Practice 3-year crop rotation"]
    },
    "Tomato___Late_blight": {
        "description": "Late blight is caused by Phytophthora infestans. It creates rapidly spreading, dark, water-soaked patches on leaves and stems. Can destroy an entire crop within days during cool, wet weather.",
        "solution": ["Remove and bag infected foliage immediately", "Apply preventive fungicide sprays (chlorothalonil, mancozeb)", "Avoid wetting leaves — use drip irrigation", "Destroy nearby volunteer tomato/potato plants"]
    },
    "Tomato___Leaf_Mold": {
        "description": "Leaf mold is caused by the fungus Passalora fulva. It produces olive-green to brown velvety mold on the underside of leaves, common in high humidity and greenhouse conditions.",
        "solution": ["Increase ventilation in greenhouses", "Reduce humidity below 85%", "Apply fungicides (copper oxychloride, chlorothalonil)", "Use resistant tomato varieties", "Space plants for better airflow"]
    },
    "Tomato___Septoria_leaf_spot": {
        "description": "Septoria leaf spot is caused by Septoria lycopersici. It produces numerous small, circular spots with dark brown borders and tan/gray centers containing tiny black dots (pycnidia).",
        "solution": ["Remove infected lower leaves promptly", "Avoid overhead watering", "Apply fungicidal sprays (chlorothalonil, copper)", "Mulch to prevent soil splash onto leaves", "Practice crop rotation"]
    },
    "Tomato___Spider_mites_Two-spotted_spider_mite": {
        "description": "Two-spotted spider mites (Tetranychus urticae) cause stippling damage on leaves — tiny yellow/white dots where the mites feed. Severe infestations cause leaf bronzing, webbing, and leaf drop.",
        "solution": ["Spray plants with strong water jets to dislodge mites", "Apply miticides or insecticidal soap", "Introduce predatory mites (Phytoseiulus persimilis)", "Maintain adequate plant hydration", "Avoid excessive nitrogen fertilization"]
    },
    "Tomato___Target_Spot": {
        "description": "Target spot is caused by the fungus Corynespora cassiicola. It creates concentric ring-patterned brown spots on leaves, similar to early blight but typically more rounded.",
        "solution": ["Apply fungicides (azoxystrobin, chlorothalonil) preventatively", "Remove and destroy infected leaves", "Ensure good air circulation", "Avoid overhead irrigation"]
    },
    "Tomato___Tomato_Yellow_Leaf_Curl_Virus": {
        "description": "Tomato Yellow Leaf Curl Virus (TYLCV) is transmitted by whiteflies. It causes severe leaf curling, yellowing, stunted growth, and dramatically reduced fruit production.",
        "solution": ["Control whitefly populations with insecticides or yellow sticky traps", "Use TYLCV-resistant tomato varieties", "Remove and destroy infected plants", "Use reflective mulches to repel whiteflies", "Install insect-proof mesh in greenhouses"]
    },
    "Tomato___Tomato_mosaic_virus": {
        "description": "Tomato mosaic virus (ToMV) causes mottled light and dark green patterns on leaves, leaf distortion, and reduced fruit quality. It spreads mechanically through handling.",
        "solution": ["Disinfect hands and tools with milk solution or trisodium phosphate", "Remove and destroy infected plants", "Use TMV/ToMV-resistant tomato varieties", "Avoid smoking near plants (tobacco mosaic cross-contamination)", "Do not save seed from infected plants"]
    },
    "Tomato___healthy": {
        "description": "The tomato leaf appears robust and healthy with no visible signs of bacterial, fungal, or viral infection.",
        "solution": ["Continue regular deep watering schedule (1–2 inches per week)", "Fertilize with tomato-specific fertilizer when first fruit sets", "Stake or cage plants for support", "Monitor regularly for early blight or whitefly activity"]
    },
}


def get_disease_details(label: str) -> dict:
    """
    Look up full disease details from a PlantVillage label string.
    Label format: 'Plant___Disease' (e.g., 'Tomato___Early_blight', 'Apple___healthy')
    
    First tries exact match in DISEASE_DATA, then parses for plant/disease names.
    """
    # Try exact match first (full PlantVillage key like 'Tomato___Bacterial_spot')
    if label in DISEASE_DATA:
        entry = DISEASE_DATA[label]
        plant_part = label.split("___")[0].replace("_", " ").strip()
        disease_part = label.split("___")[1].replace("_", " ").strip() if "___" in label else label
        is_healthy = "healthy" in disease_part.lower()
        return {
            "plant": plant_part,
            "status": "Healthy" if is_healthy else "Diseased",
            "disease_name": "Healthy" if is_healthy else disease_part.title(),
            "description": entry["description"],
            "solution": entry["solution"]
        }

    # Fallback parser for any label format
    parts = label.split("___")
    plant = parts[0].replace("_", " ").strip() if len(parts) > 1 else "Unknown"
    disease_raw = parts[1].replace("_", " ").strip() if len(parts) > 1 else label.replace("_", " ")

    # Healthy check
    if "healthy" in disease_raw.lower():
        return {
            "plant": plant,
            "status": "Healthy",
            "disease_name": "Healthy",
            "description": f"The {plant} leaf appears robust and healthy with no visible signs of infection or pest damage.",
            "solution": ["Continue regular watering schedule", "Ensure proper sunlight exposure", "Monitor regularly for early signs of disease", "Maintain proper soil nutrition"]
        }

    # Generic diseased fallback
    return {
        "plant": plant,
        "status": "Diseased",
        "disease_name": disease_raw.strip().title(),
        "description": f"A possible case of {disease_raw} detected on {plant} leaf. This condition may affect plant health and yield if left untreated.",
        "solution": ["Isolate the affected plant from healthy plants", "Consult a local agricultural extension officer", "Remove and destroy severely affected foliage", "Consider applying appropriate fungicide/pesticide"]
    }
