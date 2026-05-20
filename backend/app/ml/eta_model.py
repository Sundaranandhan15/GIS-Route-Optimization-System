import numpy as np
import pandas as pd
from sklearn.linear_model import LinearRegression
from sklearn.model_selection import train_test_split
import random
import pickle
import os

MODEL_PATH = "eta_model.pkl"

class ETAPredictor:
    def __init__(self):
        self.model = None
        self.train()

    def generate_synthetic_data(self, n_samples=1000):
        """
        Generate synthetic data for training.
        Features: Distance (km), Traffic Factor (1.0 - 2.0), Num Stops
        Target: Time (mins)
        """
        distances = np.random.uniform(1, 50, n_samples)  # 1 to 50 km
        traffic = np.random.uniform(1.0, 2.0, n_samples) # Multiplier
        stops = np.random.randint(1, 10, n_samples)      # 1 to 10 stops earlier in route?
        
        # Base speed approx 30km/h => 2 mins per km
        # Time = (Distance * 2 * Traffic) + (Stops * 5 mins per stop overhead) + Noise
        times = (distances * 2 * traffic) + (stops * 0) + np.random.normal(0, 5, n_samples)
        # Note: Stops overhead might be separate, here we predict drive time for a SEGMENT
        # Usually ETA model predicts time for a 'trip'. 
        # If we predict for the whole route:
        # Time = (Total Distance * 2 * Avg Traffic) + (Num Stops * 10 mins)
        
        # Let's frame it as: Predict total route time based on Total Distance, Traffic Level, Num Stops.
        
        X = pd.DataFrame({
            'distance_km': distances,
            'traffic_factor': traffic,
            'num_stops': stops
        })
        y = times
        return X, y

    def train(self):
        print("Training ETA model on synthetic data...")
        X, y = self.generate_synthetic_data()
        X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
        
        self.model = LinearRegression()
        self.model.fit(X_train, y_train)
        
        score = self.model.score(X_test, y_test)
        print(f"Model trained. R2 Score: {score:.2f}")
        
    def predict(self, distance_km, traffic_factor=1.2, num_stops=0):
        if not self.model:
            self.train()
            
        features = pd.DataFrame({
            'distance_km': [distance_km],
            'traffic_factor': [traffic_factor],
            'num_stops': [num_stops]
        })
        
        prediction = self.model.predict(features)[0]
        return max(0, round(prediction, 1)) # Ensure non-negative

# Singleton instance
eta_predictor = ETAPredictor()
