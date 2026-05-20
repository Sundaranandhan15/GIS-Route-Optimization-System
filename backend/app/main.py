from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
from dotenv import load_dotenv
import os

from app.services.maps_service import get_coordinates
from app.services.route_optimizer import optimize_route
from app.ml.eta_model import eta_predictor

load_dotenv()

app = FastAPI(title="Smart Delivery Route Optimizer")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Models
class AddressInput(BaseModel):
    address: str

class Location(BaseModel):
    address: str
    lat: float
    lng: float

class OptimizeRequest(BaseModel):
    start_location: str
    destinations: List[str]

# Routes
@app.get("/")
def read_root():
    return {"message": "Welcome to Smart Delivery Route Optimizer API"}

@app.post("/api/geocode")
def geocode_endpoint(input_data: AddressInput):
    coords = get_coordinates(input_data.address)
    if not coords:
        raise HTTPException(status_code=404, detail="Address not found")
    return {"address": input_data.address, "location": coords}

@app.post("/api/optimize")
def optimize_endpoint(request: OptimizeRequest):
    # 1. Geocode all addresses
    locations = []
    
    # Start
    start_coords = get_coordinates(request.start_location)
    if not start_coords:
        raise HTTPException(status_code=400, detail=f"Could not geocode start location: {request.start_location}")
    locations.append({"address": request.start_location, **start_coords, "type": "start"})
    
    # Destinations
    for dest in request.destinations:
        coords = get_coordinates(dest)
        if coords:
            locations.append({"address": dest, **coords, "type": "delivery"})
        else:
            # Continue or fail? Let's fail for now to be clear
            raise HTTPException(status_code=400, detail=f"Could not geocode destination: {dest}")
            
    # 2. Optimize Route
    try:
        result = optimize_route(locations)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
        
    # 3. Predict ETA
    # We use summary distance from result
    total_dist_km = result['total_distance_km']
    num_stops = len(locations) - 1
    
    # Simple traffic assumption or randomized
    predicted_time_mins = eta_predictor.predict(total_dist_km, traffic_factor=1.2, num_stops=num_stops)
    
    return {
        "optimized_route": result['optimized_route'],
        "total_distance_km": total_dist_km,
        "estimated_time_mins": predicted_time_mins,
        "traffic_condition": "Moderate" # Mocked
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("app.main:app", host="0.0.0.0", port=8000, reload=True)
