import React, { useState } from 'react';
import { Plus, X, MapPin, Play } from 'lucide-react';

function AddressForm({ onOptimize, isLoading }) {
    const [startLocation, setStartLocation] = useState('');
    const [destinations, setDestinations] = useState([]);
    const [currentDest, setCurrentDest] = useState('');

    const handleAddDest = () => {
        if (currentDest.trim()) {
            setDestinations([...destinations, currentDest.trim()]);
            setCurrentDest('');
        }
    };

    const handleRemoveDest = (index) => {
        const newDests = [...destinations];
        newDests.splice(index, 1);
        setDestinations(newDests);
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        let finalDestinations = [...destinations];
        const trimmedDest = currentDest.trim();
        if (trimmedDest) {
            finalDestinations.push(trimmedDest);
            setDestinations(finalDestinations);
            setCurrentDest('');
        }

        if (startLocation && finalDestinations.length > 0) {
            onOptimize(startLocation, finalDestinations);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Start Location</label>
                <div className="relative">
                    <MapPin className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                    <input
                        type="text"
                        value={startLocation}
                        onChange={(e) => setStartLocation(e.target.value)}
                        placeholder="e.g. Warehouse A, New York"
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                        required
                    />
                </div>
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Delivery Stops</label>
                <div className="flex gap-2 mb-2">
                    <input
                        type="text"
                        value={currentDest}
                        onChange={(e) => setCurrentDest(e.target.value)}
                        placeholder="Add destination..."
                        className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                        onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddDest())}
                    />
                    <button
                        type="button"
                        onClick={handleAddDest}
                        className="bg-gray-100 hover:bg-gray-200 text-gray-700 p-2 rounded-lg transition-colors"
                    >
                        <Plus className="w-6 h-6" />
                    </button>
                </div>

                <div className="space-y-2 max-h-60 overflow-y-auto">
                    {destinations.map((dest, idx) => (
                        <div key={idx} className="flex items-center justify-between bg-gray-50 p-2 rounded-md border border-gray-100 group">
                            <span className="text-sm text-gray-700 truncate">{idx + 1}. {dest}</span>
                            <button
                                type="button"
                                onClick={() => handleRemoveDest(idx)}
                                className="text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        </div>
                    ))}
                    {destinations.length === 0 && (
                        <p className="text-sm text-gray-400 italic text-center py-2">No stops added yet.</p>
                    )}
                </div>
            </div>

            <button
                type="submit"
                disabled={isLoading || !startLocation || (destinations.length === 0 && !currentDest.trim())}
                className={`w-full py-3 rounded-lg font-semibold text-white flex items-center justify-center gap-2 transition-all shadow-md transform active:scale-95
                    ${isLoading || !startLocation || (destinations.length === 0 && !currentDest.trim())
                        ? 'bg-gray-400 cursor-not-allowed'
                        : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700'}`}
            >
                {isLoading ? (
                    <span className="flex items-center gap-2">
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        Optimizing...
                    </span>
                ) : (
                    <>
                        <Play className="w-4 h-4 fill-current" />
                        Optimize Route
                    </>
                )}
            </button>
        </form>
    );
}

export default AddressForm;
