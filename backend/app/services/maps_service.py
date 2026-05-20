import googlemaps
import os
from dotenv import load_dotenv
import random

load_dotenv()

API_KEY = os.getenv("GOOGLE_MAPS_API_KEY")
# If API key is the placeholder or missing, enable mock mode
MOCK_MODE = not API_KEY or API_KEY == "your_api_key_here"

if not MOCK_MODE:
    gmaps = googlemaps.Client(key=API_KEY)
else:
    print("WARNING: Running in MOCK MODE because GOOGLE_MAPS_API_KEY is not set.")
    gmaps = None

def get_coordinates(address: str):
    """
    Convert an address to (lat, lng).
    """
    if MOCK_MODE:
        # Return random-ish coordinates near a central point (block layout)
        # Base: New Delhi (28.6139, 77.2090)
        lat_offset = random.uniform(-0.05, 0.05)
        lng_offset = random.uniform(-0.05, 0.05)
        return {"lat": 28.6139 + lat_offset, "lng": 77.2090 + lng_offset}
    
    try:
        geocode_result = gmaps.geocode(address)
        if geocode_result:
            return geocode_result[0]['geometry']['location']
    except Exception as e:
        print(f"Error geocoding {address}: {e}")
    return None

def get_distance_matrix(origins, destinations):
    """
    Get distance and duration between origins and destinations.
    origins: list of (lat, lng) tuples or addresses
    destinations: list of (lat, lng) tuples or addresses
    """
    if MOCK_MODE:
        # Generate a mock matrix
        rows = []
        for _ in origins:
            elements = []
            for _ in destinations:
                dist_value = random.randint(1000, 20000) # meters
                duration_value = int(dist_value / 500 * 60) # roughly 30km/h
                elements.append({
                    "distance": {"text": f"{dist_value/1000:.1f} km", "value": dist_value},
                    "duration": {"text": f"{duration_value//60} mins", "value": duration_value},
                    "status": "OK"
                })
            rows.append({"elements": elements})
        return {"rows": rows, "status": "OK"}

    try:
        matrix = gmaps.distance_matrix(origins, destinations, mode="driving")
        return matrix
    except Exception as e:
        print(f"Error getting distance matrix: {e}")
        return None
