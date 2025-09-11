from fastapi import APIRouter
from fastapi import UploadFile, File
from fastapi.responses import JSONResponse
from PIL import Image
import numpy as np
import tensorflow as tf

# model = tf.keras.models.load_model("models/plant_disease_model.h5")
model = tf.keras.models.load_model("models/plant_disease_model.h5", compile=False)

router = APIRouter()

@router.post("/predict_disease")
def predict_model_b(file: UploadFile = File(...)):
    try:
        image = Image.open(file.file).convert("RGB")
        image = image.resize((224, 224))
        img_array = np.array(image) / 255.0
        img_array = np.expand_dims(img_array, axis=0)
        
        prediction = model.predict(img_array)
        predicted_class = int(np.argmax(prediction))

        return {"prediction_class": predicted_class}
    except Exception as e:
        return JSONResponse(status_code=500, content={"error": str(e)})