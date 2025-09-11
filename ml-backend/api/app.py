from fastapi import FastAPI
# from api.routes import crop_model, disease_model, fertilizer_model
from api.routes import crop_model, fertilizer_model

app = FastAPI(title="Multi-Model ML API")

# Include model-specific routes
app.include_router(crop_model.router, prefix="/model-crop", tags=["Model Crop"])
# app.include_router(disease_model.router, prefix="/model-disease", tags=["Model Disease"])
app.include_router(fertilizer_model.router, prefix="/model-fertilizer", tags=["Model Fertilizer"])