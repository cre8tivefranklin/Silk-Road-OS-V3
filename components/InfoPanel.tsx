
import React, { useState, useMemo, useEffect } from 'react';
import { City, TradeAnalysis, AppMode, Route, Era } from '../types';
import { CITIES, HISTORICAL_ROUTES, ERAS } from '../constants';

interface InfoPanelProps {
    mode: AppMode;
    setMode: (mode: AppMode) => void;
    selectedCities: string[];
    resetSelection: () => void;
    analysis: TradeAnalysis | null;
    isLoading: boolean;
    onPlotRoute: () => void;
    onManualSelect?: (index: number, cityId: string) => void;
    visibleRouteIds: string[];
    setVisibleRouteIds: (ids: string[]) => void;
    selectedEra: Era;
    setSelectedEra: (era: Era) => void;
}

const InfoPanel: React.FC<InfoPanelProps> = ({ 
    mode, 
    setMode, 
    selectedCities, 
    resetSelection, 
    analysis,
    isLoading,
    onPlotRoute,
    onManualSelect,
    visibleRouteIds,
    setVisibleRouteIds,
    selectedEra,
    setSelectedEra
}) => {
    const [isConfigOpen, setIsConfigOpen] = useState(true);
    const [isLayersOpen, setIsLayersOpen] = useState(false);
    const [openRegions, setOpenRegions] = useState<Record<string, boolean>>({});
    const [activeTab, setActiveTab] = useState<'OVERVIEW' | 'HISTORY' | 'SOURCES'>('OVERVIEW');
    const [isDescriptionVisible, setIsDescriptionVisible] = useState(true);

    const getCity = (id: string) => CITIES.find(c => c.id === id);
    const availableCities = CITIES.filter(c => c.eras.includes(selectedEra));

    // Reset description visibility when selected city changes
    useEffect(() => {
        setIsDescriptionVisible(true);
    }, [selectedCities]);

    // Group routes by region
    const routesByRegion = useMemo(() => {
        const groups: Record<string, Route[]> = {};
        HISTORICAL_ROUTES.forEach(route => {
            const startCity = CITIES.find(c => c.id === route.startCityId);
            const endCity = CITIES.find(c => c.id === route.endCityId);
            
            // Only include routes valid for current era
            if (startCity?.eras.includes(selectedEra) && endCity?.eras.includes(selectedEra)) {
                const region = startCity?.region || 'Unknown';
                if (!groups[region]) groups[region] = [];
                groups[region].push(route);
            }
        });
        return groups;
    }, [selectedEra]);

    const toggleRegionRoutes = (region: string, regionRoutes: Route[]) => {
        const regionRouteIds = regionRoutes.map(r => r.id);
        const allVisible = regionRouteIds.every(id => visibleRouteIds.includes(id));
        
        let newVisibleIds: string[];
        if (allVisible) {
            newVisibleIds = visibleRouteIds.filter(id => !regionRouteIds.includes(id));
        } else {
            const missingIds = regionRouteIds.filter(id => !visibleRouteIds.includes(id));
            newVisibleIds = [...visibleRouteIds, ...missingIds];
        }
        setVisibleRouteIds(newVisibleIds);
    };

    const toggleSingleRoute = (routeId: string) => {
        if (visibleRouteIds.includes(routeId)) {
            setVisibleRouteIds(visibleRouteIds.filter(id => id !== routeId));
        } else {
            setVisibleRouteIds([...visibleRouteIds, routeId]);
        }
    };

    const toggleRegionCollapse = (region: string) => {
        setOpenRegions(prev => ({ ...prev, [region]: !prev[region] }));
    };

    const eraKeys: Era[] = ['CLASSICAL', 'GOLDEN_AGE', 'MONGOL_EMPIRE'];

    return (
        <div className="h-full w-full bg-[#f0f0f0] border-4 border-black p-4 flex flex-col shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] overflow-y-auto relative text-[#1a1a1a]">
            
            {/* Timeline Control */}
            <div className="mb-6 border-b-4 border-black pb-4">
                <div className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Temporal Shift</div>
                <div className="flex flex-col gap-2">
                    <input 
                        type="range" 
                        min="0" 
                        max="2" 
                        step="1" 
                        value={eraKeys.indexOf(selectedEra)}
                        onChange={(e) => {
                            setSelectedEra(eraKeys[parseInt(e.target.value)]);
                            resetSelection(); // Reset selection on era change to avoid invalid cities
                        }}
                        className="w-full h-4 bg-gray-300 rounded-none appearance-none cursor-pointer border-2 border-black [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-8 [&::-webkit-slider-thumb]:bg-[#ff3333] [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-black"
                    />
                    <div className="flex justify-between items-center bg-black text-white p-2">
                         <span className="font-bold uppercase text-xs">Era:</span>
                         <span className="font-mono font-bold text-xs">{ERAS[selectedEra]}</span>
                    </div>
                </div>
            </div>

            {/* Mode Controls */}
            <div className="flex flex-col gap-2 mb-6">
                <div className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-1">System Mode</div>
                <div className="flex gap-2">
                    <button 
                        onClick={() => { setMode(AppMode.EXPLORE); resetSelection(); }}
                        className={`flex-1 py-3 px-2 font-bold text-sm uppercase border-2 border-black transition-all shadow-[4px_4px_0px_0px_rgba(0,0,0,0)] hover:translate-y-[-2px] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:translate-y-0 active:shadow-none
                            ${mode === AppMode.EXPLORE ? 'bg-black text-white' : 'bg-white text-black'}`}
                    >
                        [ Explore ]
                    </button>
                    <button 
                        onClick={() => { setMode(AppMode.PLOT_ROUTE); resetSelection(); }}
                        className={`flex-1 py-3 px-2 font-bold text-sm uppercase border-2 border-black transition-all shadow-[4px_4px_0px_0px_rgba(0,0,0,0)] hover:translate-y-[-2px] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:translate-y-0 active:shadow-none
                            ${mode === AppMode.PLOT_ROUTE ? 'bg-[#ff3333] text-white' : 'bg-white text-black'}`}
                    >
                        [ Plot ]
                    </button>
                </div>
            </div>

            {/* Layer Control */}
            <div className="mb-6">
                <div 
                    className="border-b-4 border-black pb-2 flex justify-between items-center cursor-pointer hover:bg-gray-200 transition-colors"
                    onClick={() => setIsLayersOpen(!isLayersOpen)}
                >
                    <h2 className="text-lg font-black uppercase">Historical Layers</h2>
                    <span className="font-mono font-bold">{isLayersOpen ? '[-]' : '[+]'}</span>
                </div>
                
                {isLayersOpen && (
                    <div className="border-l-2 border-r-2 border-b-2 border-black p-2 bg-white flex flex-col gap-2 max-h-64 overflow-y-auto shadow-[4px_4px_0px_0px_rgba(0,0,0,0.2)]">
                        {Object.keys(routesByRegion).length === 0 && (
                            <div className="text-xs font-mono text-gray-500 p-2">No historical routes mapped for this era.</div>
                        )}
                        {Object.entries(routesByRegion).map(([region, routes]) => {
                            const isAllVisible = routes.every(r => visibleRouteIds.includes(r.id));
                            const isSomeVisible = !isAllVisible && routes.some(r => visibleRouteIds.includes(r.id));
                            const isOpen = openRegions[region] ?? true;

                            return (
                                <div key={region} className="flex flex-col">
                                    <div className="flex items-center justify-between mb-1 bg-gray-100 p-1 hover:bg-gray-200">
                                        <div className="flex items-center gap-2">
                                            <div 
                                                className={`w-4 h-4 border-2 border-black flex items-center justify-center cursor-pointer ${isAllVisible ? 'bg-black' : (isSomeVisible ? 'bg-gray-400' : 'bg-white')}`}
                                                onClick={() => toggleRegionRoutes(region, routes)}
                                            >
                                                {isAllVisible && <div className="w-2 h-2 bg-white" />}
                                                {isSomeVisible && <div className="w-2 h-2 bg-white opacity-50" />}
                                            </div>
                                            <span 
                                                className="text-xs font-bold uppercase cursor-pointer"
                                                onClick={() => toggleRegionCollapse(region)}
                                            >
                                                {region}
                                            </span>
                                        </div>
                                        <span 
                                            className="font-mono text-[10px] cursor-pointer"
                                            onClick={() => toggleRegionCollapse(region)}
                                        >
                                            {isOpen ? '[-]' : '[+]'}
                                        </span>
                                    </div>

                                    {isOpen && (
                                        <div className="pl-4 flex flex-col gap-1 border-l-2 border-gray-300 ml-2">
                                            {routes.map(route => {
                                                const startName = CITIES.find(c => c.id === route.startCityId)?.name;
                                                const endName = CITIES.find(c => c.id === route.endCityId)?.name;
                                                const isVisible = visibleRouteIds.includes(route.id);
                                                
                                                return (
                                                    <label key={route.id} className="flex items-center gap-2 cursor-pointer hover:bg-gray-100 p-1 group">
                                                        <input 
                                                            type="checkbox" 
                                                            className="hidden"
                                                            checked={isVisible}
                                                            onChange={() => toggleSingleRoute(route.id)}
                                                        />
                                                        <div className={`w-3 h-3 border-2 border-black flex items-center justify-center shrink-0 transition-colors ${isVisible ? 'bg-black' : 'bg-white group-hover:bg-gray-200'}`}>
                                                            {isVisible && <div className="w-1.5 h-1.5 bg-white" />}
                                                        </div>
                                                        <span className={`text-[10px] font-mono uppercase truncate ${isVisible ? 'text-black' : 'text-gray-400'}`}>
                                                            {startName} -> {endName}
                                                        </span>
                                                    </label>
                                                );
                                            })}
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>

            {/* Context Area */}
            <div className="flex-1 flex flex-col gap-4">
                
                {mode === AppMode.EXPLORE && selectedCities.length === 0 && (
                     <div className="border-b-4 border-black pb-2 mb-2">
                         <h2 className="text-2xl font-black uppercase">Status Log</h2>
                         <p className="font-mono text-sm mt-4">
                            > WAITING FOR INPUT...<br/>
                            > CURRENT ERA: {selectedEra}<br/>
                            > SELECT A NODE ON THE GRID TO VIEW DATA.
                        </p>
                     </div>
                )}

                {/* City Details (Single Selection) - Updated with Tabs */}
                {selectedCities.length === 1 && mode === AppMode.EXPLORE && (
                    <div className="animate-in fade-in slide-in-from-bottom-4 duration-300 flex flex-col h-full">
                        <div className="bg-black text-white p-4 mb-2 shadow-[4px_4px_0px_0px_rgba(255,0,0,1)] flex justify-between items-start">
                            <div>
                                <h3 className="text-3xl font-bold uppercase leading-none">{getCity(selectedCities[0])?.name}</h3>
                                <p className="text-xs uppercase mt-2 text-[#ff3333] font-bold">
                                    {getCity(selectedCities[0])?.region}
                                </p>
                            </div>
                            <button 
                                onClick={() => setIsDescriptionVisible(!isDescriptionVisible)}
                                className="ml-2 text-[10px] font-bold uppercase border border-white px-2 py-1 hover:bg-white hover:text-black transition-colors shrink-0"
                            >
                                {isDescriptionVisible ? '[ HIDE ]' : '[ SHOW ]'}
                            </button>
                        </div>

                        {/* Tabs & Content */}
                        {isDescriptionVisible && (
                            <>
                                <div className="flex border-b-4 border-black mb-4">
                                    {(['OVERVIEW', 'HISTORY', 'SOURCES'] as const).map(tab => (
                                        <button
                                            key={tab}
                                            onClick={() => setActiveTab(tab)}
                                            className={`flex-1 py-2 text-xs font-bold uppercase transition-colors
                                                ${activeTab === tab ? 'bg-[#ff3333] text-white' : 'bg-white text-black hover:bg-gray-200'}`}
                                        >
                                            {tab}
                                        </button>
                                    ))}
                                </div>

                                {/* Tab Content */}
                                <div className="flex-1 overflow-y-auto">
                                    {activeTab === 'OVERVIEW' && (
                                        <div className="border-2 border-black p-4 text-sm bg-white">
                                            <p className="mb-2 font-bold">> NODE STATUS: ACTIVE</p>
                                            <p className="mb-4 text-xs font-mono">{getCity(selectedCities[0])?.coords.lat.toFixed(4)}, {getCity(selectedCities[0])?.coords.lng.toFixed(4)}</p>
                                            <p className="leading-relaxed">
                                                {getCity(selectedCities[0])?.description}
                                            </p>
                                            <div className="mt-4 pt-4 border-t-2 border-gray-200">
                                                <p className="text-xs font-bold text-gray-500">ACTIVE DURING:</p>
                                                <div className="flex flex-wrap gap-1 mt-1">
                                                    {getCity(selectedCities[0])?.eras.map(era => (
                                                        <span key={era} className={`text-[10px] px-1 border border-black ${era === selectedEra ? 'bg-black text-white' : 'bg-white text-gray-400'}`}>
                                                            {era}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    {activeTab === 'HISTORY' && (
                                        <div className="border-2 border-black p-4 bg-white">
                                            <p className="text-sm font-bold mb-2">> HISTORICAL SIGNIFICANCE</p>
                                            <p className="text-sm leading-relaxed border-l-4 border-[#ff3333] pl-3 italic text-gray-800">
                                                "{getCity(selectedCities[0])?.description}"
                                            </p>
                                            {/* Placeholder for deeper historical content if available */}
                                            <div className="mt-4 p-2 bg-gray-100 border border-gray-300">
                                                <p className="text-xs font-mono text-gray-500">ERA CONTEXT: {ERAS[selectedEra]}</p>
                                            </div>
                                        </div>
                                    )}

                                    {activeTab === 'SOURCES' && (
                                        <div className="border-2 border-black p-4 bg-white">
                                            <p className="text-sm font-bold mb-2">> ARCHIVAL SOURCES (APA6)</p>
                                            <ul className="flex flex-col gap-3">
                                                {getCity(selectedCities[0])?.sources.map((source, idx) => (
                                                    <li key={idx} className="text-xs font-mono leading-relaxed pl-4 -indent-4 break-words">
                                                        {source.url ? (
                                                            <a 
                                                                href={source.url} 
                                                                target="_blank" 
                                                                rel="noopener noreferrer"
                                                                className="hover:text-[#ff3333] hover:underline decoration-1 underline-offset-2 flex flex-col gap-1 group"
                                                            >
                                                                <span>{source.citation}</span>
                                                                <span className="text-[10px] bg-black text-white w-fit px-1 group-hover:bg-[#ff3333] transition-colors mt-1">
                                                                    [ ACCESS SOURCE -> ]
                                                                </span>
                                                            </a>
                                                        ) : (
                                                            source.citation
                                                        )}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}
                                </div>
                            </>
                        )}
                    </div>
                )}

                {/* Route Plotting UI */}
                {mode === AppMode.PLOT_ROUTE && (
                    <div className="flex flex-col gap-4">
                         <div 
                            className="border-b-4 border-black pb-2 mb-2 flex justify-between items-center cursor-pointer hover:bg-gray-200"
                            onClick={() => setIsConfigOpen(!isConfigOpen)}
                         >
                            <h2 className="text-lg font-black uppercase">Route Configuration</h2>
                            <span className="font-mono font-bold">{isConfigOpen ? '[-]' : '[+]'}</span>
                        </div>
                        
                        {isConfigOpen && (
                            <div className="flex flex-col gap-2 animate-in slide-in-from-top-2 duration-200">
                                {[0, 1, 2, 3, 4].map((index) => {
                                    if (index > selectedCities.length) return null;
                                    const isFilled = index < selectedCities.length;
                                    let label = `Waypoint 0${index + 1}`;
                                    if (index === 0) label = "Origin Node";
                                    else if (index === selectedCities.length - 1 && selectedCities.length > 1) label = "Terminus Node";
                                    else if (index === 4) label = "Terminus Node";

                                    const labelColor = index === 0 ? "bg-black" : (index === selectedCities.length - 1 && selectedCities.length > 1 ? "bg-[#ff3333]" : "bg-gray-500");

                                    return (
                                        <div key={index} className="flex flex-col gap-1">
                                            <div className="flex justify-between items-end">
                                                <label className={`text-[10px] font-bold uppercase ${labelColor} text-white inline-block px-1 w-fit shadow-[2px_2px_0px_0px_rgba(0,0,0,0.5)]`}>
                                                    {label}
                                                </label>
                                                {index < selectedCities.length && index > 0 && index === selectedCities.length - 1 && (
                                                     <span className="text-[10px] font-bold text-[#ff3333] animate-pulse">END OF LINE</span>
                                                )}
                                            </div>
                                            <select 
                                                className={`w-full border-2 border-black p-2 font-mono text-sm uppercase focus:outline-none focus:bg-gray-100 ${!isFilled ? 'text-gray-400 italic' : ''}`}
                                                value={selectedCities[index] || ''}
                                                onChange={(e) => onManualSelect && onManualSelect(index, e.target.value)}
                                            >
                                                <option value="">{isFilled ? "[ SELECT NODE ]" : "[ + ADD STOP ]"}</option>
                                                {availableCities.map(city => (
                                                    <option key={city.id} value={city.id}>
                                                        {city.name} ({city.region})
                                                    </option>
                                                ))}
                                            </select>
                                            {index < selectedCities.length - 1 && (
                                                <div className="flex justify-center -my-1 z-10">
                                                    <span className="text-xs font-bold bg-white px-1">↓</span>
                                                </div>
                                            )}
                                        </div>
                                    );
                                })}

                                {selectedCities.length >= 2 && !analysis && !isLoading && (
                                    <button 
                                        onClick={onPlotRoute}
                                        className="w-full py-4 mt-4 bg-black text-white font-bold text-lg hover:bg-[#ff3333] transition-colors uppercase border-2 border-transparent hover:border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:translate-y-1 active:shadow-none"
                                    >
                                        Compute Logistics
                                    </button>
                                )}
                                
                                <div className="text-right">
                                    <button onClick={resetSelection} className="text-xs underline font-bold hover:text-[#ff3333]">[ RESET ROUTE ]</button>
                                </div>
                            </div>
                        )}
                    </div>
                )}

                {/* Analysis Output */}
                {isLoading && (
                    <div className="border-2 border-black p-4 bg-white mt-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                        <p className="animate-pulse font-mono text-sm font-bold text-[#ff3333]">> COMPUTING LOGISTICS VIA GEMINI CORE...</p>
                    </div>
                )}

                {analysis && (
                    <div className="flex flex-col gap-4 animate-in zoom-in-95 duration-300 mt-2 pb-4">
                         <div className="border-b-4 border-black pb-2 mb-2">
                             <h2 className="text-lg font-black uppercase">Manifest</h2>
                         </div>

                        <div className="bg-white border-2 border-black p-4 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                            <p className="text-sm font-bold mb-4 border-b-2 border-gray-200 pb-2">{analysis.route}</p>
                            
                            <div className="grid grid-cols-1 gap-4 mb-4">
                                <div>
                                    <span className="text-xs font-bold bg-black text-white px-1">COMMODITIES</span>
                                    <ul className="text-xs list-disc list-inside mt-1 font-mono">
                                        {analysis.goods.map((g, i) => <li key={i}>{g}</li>)}
                                    </ul>
                                </div>
                                <div className="grid grid-cols-2 gap-2">
                                    <div>
                                        <span className="text-xs font-bold bg-[#ff3333] text-white px-1">HAZARDS</span>
                                        <ul className="text-xs list-disc list-inside mt-1 font-mono text-red-900">
                                            {analysis.risks.map((r, i) => <li key={i}>{r}</li>)}
                                        </ul>
                                    </div>
                                    <div>
                                        <span className="text-xs font-bold bg-purple-700 text-white px-1">PATHOGENS</span>
                                        <ul className="text-xs list-disc list-inside mt-1 font-mono text-purple-900">
                                            {analysis.diseases?.map((d, i) => <li key={i}>{d}</li>)}
                                        </ul>
                                    </div>
                                </div>
                            </div>

                            <div className="mb-4">
                                <span className="text-xs font-bold bg-black text-white px-1">YIELD ANALYSIS</span>
                                <p className="text-sm mt-1 leading-tight">{analysis.benefits}</p>
                            </div>

                            <div>
                                <span className="text-xs font-bold bg-black text-white px-1">HISTORICAL ARCHIVE</span>
                                <p className="text-xs mt-1 text-gray-600 italic border-l-4 border-black pl-2 py-1 bg-gray-50">"{analysis.historicalContext}"</p>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Footer */}
            <div className="mt-auto pt-4 border-t-4 border-black text-[10px] uppercase text-gray-500">
                SYS_VER: 4.0.0 // {selectedEra}
            </div>
        </div>
    );
};

export default InfoPanel;
