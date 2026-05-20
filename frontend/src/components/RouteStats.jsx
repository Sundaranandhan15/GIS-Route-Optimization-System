import React from 'react';
import { Clock, Navigation, Activity } from 'lucide-react';

function RouteStats({ stats }) {
    if (!stats) return null;

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
                <div className="p-3 bg-blue-100 text-blue-600 rounded-lg">
                    <Navigation className="w-6 h-6" />
                </div>
                <div>
                    <p className="text-sm text-gray-500">Total Distance</p>
                    <p className="text-xl font-bold text-gray-800">{stats.total_distance_km} km</p>
                </div>
            </div>

            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
                <div className="p-3 bg-green-100 text-green-600 rounded-lg">
                    <Clock className="w-6 h-6" />
                </div>
                <div>
                    <p className="text-sm text-gray-500">Est. Delivery Time</p>
                    <p className="text-xl font-bold text-gray-800">{stats.estimated_time_mins} mins</p>
                </div>
            </div>

            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
                <div className="p-3 bg-indigo-100 text-indigo-600 rounded-lg">
                    <Activity className="w-6 h-6" />
                </div>
                <div>
                    <p className="text-sm text-gray-500">Traffic Condition</p>
                    <p className="text-xl font-bold text-gray-800">{stats.traffic_condition}</p>
                </div>
            </div>
        </div>
    );
}

export default RouteStats;
