import { useState } from 'react'
import { Truck, AlertTriangle } from 'lucide-react'
import AddressForm from './components/AddressForm'
import MapContainer from './components/MapContainer'
import RouteStats from './components/RouteStats'
import { optimizeRoute } from './services/api'

function App() {
  const [routeData, setRouteData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

  const handleOptimize = async (start, destinations) => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await optimizeRoute(start, destinations);
      setRouteData(data);
    } catch (err) {
      setError(err.response?.data?.detail || "Failed to optimize route. Please check backend connection.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      <header className="w-full bg-white shadow-sm py-4 px-6 z-10">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-2 rounded-lg text-white">
              <Truck className="w-6 h-6" />
            </div>
            <h1 className="text-xl font-bold text-gray-800 tracking-tight">SmartRoute <span className="text-blue-600">AI</span></h1>
          </div>
          {!apiKey && (
            <div className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
              <AlertTriangle className="w-3 h-3" />
              No API Key Detected
            </div>
          )}
        </div>
      </header>

      <main className="flex-1 w-full max-w-7xl mx-auto p-4 md:p-6 flex flex-col gap-6">

        {/* Top: Stats (Only visible if data exists) */}
        {routeData && <RouteStats stats={routeData} />}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1 min-h-[600px]">
          {/* Left: Input Panel */}
          <div className="lg:col-span-1 flex flex-col gap-6">
            <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
              <h2 className="text-lg font-semibold mb-6 flex items-center gap-2 text-gray-800">
                Route Planner
              </h2>
              <AddressForm onOptimize={handleOptimize} isLoading={isLoading} />

              {error && (
                <div className="mt-4 p-3 bg-red-50 border border-red-100 rounded-lg text-red-600 text-sm">
                  {error}
                </div>
              )}
            </div>

            {/* Route Itinerary List (if data exists) */}
            {routeData && (
              <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100 flex-1 overflow-hidden flex flex-col">
                <h3 className="text-md font-semibold mb-4 text-gray-800">Optimized Itinerary</h3>
                <div className="overflow-y-auto flex-1 pr-2 space-y-4">
                  {routeData.optimized_route.map((stop, i) => (
                    <div key={i} className="flex gap-3 relative">
                      {/* Timeline line */}
                      {i < routeData.optimized_route.length - 1 && (
                        <div className="absolute left-[14px] top-8 bottom-[-16px] w-[2px] bg-gray-200"></div>
                      )}

                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 z-10
                                        ${i === 0 || i === routeData.optimized_route.length - 1 ? 'bg-blue-600 text-white' : 'bg-white border-2 border-blue-600 text-blue-600'}`}>
                        {i + 1}
                      </div>
                      <div className="pb-2">
                        <p className="font-semibold text-gray-800 text-sm">{stop.address}</p>
                        <p className="text-xs text-gray-500 capitalize">{stop.type}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right: Map */}
          <div className="lg:col-span-2 bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden relative min-h-[500px] lg:h-auto">
            <MapContainer
              route={routeData?.optimized_route}
              apiKey={apiKey || ""}
            />
          </div>
        </div>
      </main>
    </div>
  )
}

export default App
