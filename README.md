# 🚚 SmartRoute AI: GIS Route Optimization System

An intelligent, AI-powered route optimization and machine learning ETA prediction engine integrated with the Google Maps API. This system enables users to input a starting location and multiple delivery addresses, calculate the mathematically optimal path, display the route on an interactive GIS map, and estimate real-time travel durations using machine learning.

---

## 🌟 Key Features

- **📍 Multi-Stop Route Optimization**: Employs an optimized Traveling Salesperson Problem (TSP) solver using the Nearest Neighbor algorithm to rearrange stops for the shortest, most efficient route.
- **🗺️ Interactive GIS Map Visualization**: Renders optimized routes, markers, and path directions dynamically using the **Google Maps JavaScript API**.
- **🤖 Machine Learning ETA Prediction**: Built-in `Scikit-Learn` Linear Regression model that predicts transit times based on distance, moderate traffic factors, and the number of delivery stops.
- **🔍 Automated Geocoding**: Converts natural language addresses into precise latitude/longitude coordinates on the fly using Google Maps Geocoding.
- **📊 Real-Time Route Statistics**: Sleek dashboards highlighting total distance in kilometers, estimated travel time, traffic conditions, and stop-by-stop itineraries.
- **⚡ Modern Responsive UI**: Developed using React, Vite, Tailwind CSS, and Lucide Icons with fully responsive layouts.

---

## 🏗️ Architecture & Data Flow

```mermaid
graph TD
    A[React Frontend] -->|1. Submit Start & Destinations| B[FastAPI Backend]
    B -->|2. Geocode Addresses| C[Google Maps Geocoding API]
    C -->|3. Coordinates| B
    B -->|4. Request Distance Matrix| D[Google Maps Distance Matrix API]
    D -->|5. Distance & Time Weights| B
    B -->|6. Solve TSP Algorithm| E[Route Optimizer Service]
    B -->|7. Predict Segment Durations| F[ML ETA Predictor Model]
    B -->|8. Return Optimized Route & Stats| A
    A -->|9. Draw Route & Markers| G[Interactive Map Component]
```

---

## 📂 Project Directory Structure

```text
GIS-Route-Optimization-System/
├── backend/
│   ├── app/
│   │   ├── ml/
│   │   │   └── eta_model.py          # Scikit-Learn Linear Regression model for ETA
│   │   ├── services/
│   │   │   ├── maps_service.py       # Google Maps API geocoding & distance matrix integrations
│   │   │   └── route_optimizer.py    # TSP Nearest Neighbor solver & route sequencer
│   │   ├── __init__.py
│   │   └── main.py                   # FastAPI Application entry point & endpoints
│   ├── requirements.txt              # Backend dependencies (FastAPI, scikit-learn, etc.)
│   └── .env                          # Backend environment variables
└── frontend/
    ├── src/
    │   ├── components/               # UI components (AddressForm, MapContainer, RouteStats)
    │   ├── services/                 # Frontend API client
    │   ├── App.jsx                   # Main React entry component
    │   ├── main.jsx                  # React DOM mount point
    │   ├── index.css                 # Global CSS rules
    │   └── App.css                   # Layout specific styles
    ├── index.html                    # HTML Shell
    ├── package.json                  # Frontend dependencies and scripts
    ├── tailwind.config.js            # Tailwind styling framework configuration
    ├── vite.config.js                # Vite build config
    └── .env                          # Frontend environment variables
```

---

## 🛠️ Technology Stack

| Layer | Technologies & Libraries |
| :--- | :--- |
| **Frontend** | React (Hooks, State), Vite, Tailwind CSS, Lucide React, Google Maps JS SDK |
| **Backend** | FastAPI, Uvicorn (ASGI Server), Python-dotenv, HTTPX |
| **Data & Algorithms** | NumPy, Pandas, NetworkX |
| **Machine Learning** | Scikit-Learn (Linear Regression, Train-Test-Split) |
| **APIs Used** | Google Maps Geocoding API, Google Maps Distance Matrix API |

---

## 🚀 Setup & Installation Instructions

### Prerequisites
- **Python 3.8+**
- **Node.js 16+**
- **Google Maps API Key** (with Geocoding API, Distance Matrix API, and Maps JavaScript API enabled)

---

### 1. Backend Setup

1. Navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Create and activate a Python virtual environment:
   ```bash
   python -m venv venv
   # On Windows:
   venv\Scripts\activate
   # On macOS/Linux:
   source venv/bin/activate
   ```
3. Install required packages:
   ```bash
   pip install -r requirements.txt
   ```
4. Create a `.env` file in the `backend` folder:
   ```env
   GOOGLE_MAPS_API_KEY=your_google_maps_api_key_here
   ```
5. Run the FastAPI development server:
   ```bash
   uvicorn app.main:app --reload --port 8000
   ```
   *The API will be available at `http://localhost:8000` (docs available at `/docs`).*

---

### 2. Frontend Setup

1. Navigate to the `frontend` directory:
   ```bash
   cd ../frontend
   ```
2. Install npm dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `frontend` folder:
   ```env
   VITE_GOOGLE_MAPS_API_KEY=your_google_maps_api_key_here
   ```
4. Start the frontend Vite development server:
   ```bash
   npm run dev
   ```
   *The application will run locally at `http://localhost:5173`.*

---

## 🤖 Machine Learning Model Details

The backend features an **ETA Prediction Model** powered by a Scikit-Learn linear regression pipeline. 
- **Features**: Takes `distance_km`, `traffic_factor`, and `num_stops` as inputs.
- **Training**: Dynamically trains on system-generated synthetic historic transportation datasets upon initialization, validating with an $R^2$ check.
- **Predictive Ability**: Incorporates travel overhead (e.g., stopping time, traffic coefficient) to estimate drive duration dynamically instead of simple static velocity divisions.

---

## 📄 License
This project is licensed under the MIT License - see the LICENSE file for details.
