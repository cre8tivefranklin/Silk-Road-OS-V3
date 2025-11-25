
import React, { useState, useCallback } from 'react';
import SilkRoadMap from './components/SilkRoadMap';
import InfoPanel from './components/InfoPanel';
import { AppMode, TradeAnalysis, Era } from './types';
import { analyzeTradeRoute } from './services/geminiService';
import { CITIES, HISTORICAL_ROUTES } from './constants';

const App: React.FC = () => {
  const [mode, setMode] = useState<AppMode>(AppMode.EXPLORE);
  const [selectedCities, setSelectedCities] = useState<string[]>([]);
  const [analysis, setAnalysis] = useState<TradeAnalysis | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [visibleRouteIds, setVisibleRouteIds] = useState<string[]>(HISTORICAL_ROUTES.map(r => r.id));
  const [selectedEra, setSelectedEra] = useState<Era>('GOLDEN_AGE');

  const handleCityClick = useCallback((cityId: string) => {
    if (mode === AppMode.EXPLORE) {
      setSelectedCities([cityId]);
      setAnalysis(null);
    } else if (mode === AppMode.PLOT_ROUTE) {
      // Allow appending up to 5 cities
      if (selectedCities.length < 5) {
          setSelectedCities(prev => [...prev, cityId]);
          setAnalysis(null);
      }
    }
  }, [mode, selectedCities]);

  const handleManualSelect = (index: number, cityId: string) => {
    setAnalysis(null);
    setSelectedCities(prev => {
      const newCities = [...prev];
      if (!cityId) {
          // If clearing a slot, remove it.
          newCities.splice(index, 1);
      } else {
          // If index is within bounds or next available slot
          newCities[index] = cityId;
      }
      return newCities.filter(Boolean);
    });
  };

  const handlePlotRoute = async () => {
    if (selectedCities.length < 2) return;

    setIsLoading(true);
    setAnalysis(null);

    const cityNames = selectedCities.map(id => CITIES.find(c => c.id === id)?.name || id);

    const result = await analyzeTradeRoute(cityNames);
    
    setAnalysis(result);
    setIsLoading(false);
  };

  const resetSelection = () => {
    setSelectedCities([]);
    setAnalysis(null);
  };

  return (
    <div className="h-screen w-screen flex flex-col md:flex-row bg-[#e5e5e5] p-2 md:p-6 gap-4 overflow-hidden">
      {/* Left Column: Map */}
      <div className="flex-1 h-1/2 md:h-full min-h-[300px] shadow-[8px_8px_0px_0px_rgba(0,0,0,0.2)]">
        <SilkRoadMap 
            selectedCities={selectedCities} 
            onCityClick={handleCityClick}
            mode={mode}
            visibleRouteIds={visibleRouteIds}
            selectedEra={selectedEra}
        />
      </div>

      {/* Right Column: Controls */}
      <div className="w-full md:w-[420px] h-1/2 md:h-full shrink-0">
        <InfoPanel 
            mode={mode}
            setMode={setMode}
            selectedCities={selectedCities}
            resetSelection={resetSelection}
            analysis={analysis}
            isLoading={isLoading}
            onPlotRoute={handlePlotRoute}
            onManualSelect={handleManualSelect}
            visibleRouteIds={visibleRouteIds}
            setVisibleRouteIds={setVisibleRouteIds}
            selectedEra={selectedEra}
            setSelectedEra={setSelectedEra}
        />
      </div>
    </div>
  );
};

export default App;
