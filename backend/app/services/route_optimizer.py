import numpy as np
import networkx as nx
from app.services.maps_service import get_distance_matrix

def solve_tsp_nearest_neighbor(dist_matrix, start_index=0):
    """
    Simple Nearest Neighbor heuristic for TSP.
    dist_matrix: NxN numpy array where dist_matrix[i][j] is distance from i to j.
    """
    num_locations = dist_matrix.shape[0]
    visited = [False] * num_locations
    path = [start_index]
    visited[start_index] = True
    
    current_index = start_index
    total_distance = 0
    
    for _ in range(num_locations - 1):
        nearest_dist = float('inf')
        nearest_index = -1
        
        for i in range(num_locations):
            if not visited[i]:
                if dist_matrix[current_index][i] < nearest_dist:
                    nearest_dist = dist_matrix[current_index][i]
                    nearest_index = i
        
        if nearest_index != -1:
            visited[nearest_index] = True
            path.append(nearest_index)
            total_distance += nearest_dist
            current_index = nearest_index
            
    # Return to start (optional, but standard for TSP)
    total_distance += dist_matrix[current_index][start_index]
    path.append(start_index)
    
    return path, total_distance

def optimize_route(locations):
    """
    locations: List of dicts {'lat': ..., 'lng': ..., 'address': ...}
    The first location is assumed to be the depot/start.
    """
    if not locations or len(locations) < 2:
        return locations, 0

    coords = [f"{loc['lat']},{loc['lng']}" for loc in locations]
    
    # Get Distance Matrix
    # Google Maps Distance Matrix limits: 100 elements per request.
    # We'll assume N is small (< 10) for this demo.
    dm_result = get_distance_matrix(coords, coords)
    
    if not dm_result or dm_result['status'] != 'OK':
        # Fallback or error
        raise Exception("Could not fetch distance matrix")

    # Parse matrix
    rows = dm_result['rows']
    n = len(locations)
    matrix = np.zeros((n, n))
    
    for i in range(n):
        elements = rows[i]['elements']
        for j in range(n):
            if i == j:
                matrix[i][j] = 0
            else:
                # Value is in meters
                matrix[i][j] = elements[j]['distance']['value']
                
    # Solve TSP
    path_indices, total_meters = solve_tsp_nearest_neighbor(matrix, start_index=0)
    
    # Reorder locations
    optimized_locations = [locations[i] for i in path_indices]
    
    return {
        "optimized_route": optimized_locations,
        "total_distance_meters": total_meters,
        "total_distance_km": round(total_meters / 1000, 2)
    }
