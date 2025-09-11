from fastapi import APIRouter

import joblib
import pandas as pd

model = joblib.load("models/fertilizer_model.pkl")
GOOGLE_SHEET_CSV_URL = ""
router = APIRouter()

# @app.get("/predict_fertilizer")
router.get("/predict_fertilizer")
def predict_crop():
    try:
        df = pd.read_csv(GOOGLE_SHEET_CSV_URL)
        prediction = model.predict(df)
        fertilizer = prediction[0]

        return {"recommended_crop": fertilizer}
    except Exception as e:
        return {"error": str(e)}