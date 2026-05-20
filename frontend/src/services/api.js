import axios from 'axios';

const API_URL = 'http://localhost:8000/api';

export const optimizeRoute = async (startLocation, destinations) => {
    try {
        const response = await axios.post(`${API_URL}/optimize`, {
            start_location: startLocation,
            destinations: destinations
        });
        return response.data;
    } catch (error) {
        console.error("Error optimizing route:", error);
        throw error;
    }
};
