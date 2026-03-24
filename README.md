# Startup Guide for Plant Disease Detection

## Prerequisites
1. **Python 3.9+**
2. **Node.js 18+**
3. **MongoDB** (running locally on `mongodb://localhost:27017`)

## Installation

### 1. Backend Setup
```powershell
cd backend
python -m venv venv
.\venv\Scripts\Activate
pip install -r requirements.txt
```

### 2. Frontend Setup
```powershell
cd frontend
npm install
```

## Running the Application

### Option A: Manual (Two Terminals)

**Terminal 1 (Backend):**
```powershell
cd backend
.\venv\Scripts\Activate
python -m app.main
```

**Terminal 2 (Frontend):**
```powershell
cd frontend
npm run dev
```

### Option B: Automated Script
Run the provided `start_all.ps1` in the root directory.

## Features to Test
1. **Healthy Leaf**: Upload a potato leaf (healthy).
2. **Diseased Leaf**: Upload a tomato leaf with blight symptoms.
3. **Non-Leaf Image**: Upload a photo of a person to test "Human detection".
4. **Blurry Image**: Upload a very out-of-focus image to test "Quality issue".
