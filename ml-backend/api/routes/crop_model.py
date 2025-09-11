from fastapi import APIRouter

import joblib
import pandas as pd
import random

model = joblib.load("models/crop_model.pkl")
GOOGLE_SHEET_CSV_URL = ""
router = APIRouter()

def generate_random_soil_data():
    return {
        "N": round(random.uniform(0, 140), 2),
        "P": round(random.uniform(5, 145), 2),
        "K": round(random.uniform(5, 205), 2),
        "ph": round(random.uniform(3.5, 9.5), 2)
    }


# @app.get("/predict_crop")
@router.get("/predict_crop")
def predict_crop():
    try:
        
        df = pd.read_csv(GOOGLE_SHEET_CSV_URL)

        random_data = generate_random_soil_data()

        for col in ['N', 'P', 'K', 'ph']:
            df.at[0, col] = random_data[col]

        df[['N', 'P', 'K', 'ph']] = df[['N', 'P', 'K', 'ph']].astype(float)

        features = df[['N', 'P', 'K', 'temperature', 'humidity', 'ph', 'rainfall']].iloc[0:1]
        prediction = model.predict(features)
        predicted_crop = prediction[0]

        return {"recommended_crop": predicted_crop.capitalize()}
    except Exception as e:
        return {"error": str(e)}