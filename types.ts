
export interface Coordinate {
    lat: number;
    lng: number;
}

export type Era = 'CLASSICAL' | 'GOLDEN_AGE' | 'MONGOL_EMPIRE';

export interface Source {
    citation: string; // APA6 format
    url?: string;
}

export interface City {
    id: string;
    name: string;
    coords: Coordinate;
    region: string;
    eras: Era[];
    description: string;
    sources: Source[];
}

export interface Route {
    id: string;
    startCityId: string;
    endCityId: string;
    distance?: number; // approximate relative distance
}

export interface TradeAnalysis {
    route: string;
    goods: string[];
    risks: string[];
    diseases: string[];
    benefits: string;
    historicalContext: string;
}

export enum AppMode {
    EXPLORE = 'EXPLORE',
    PLOT_ROUTE = 'PLOT_ROUTE'
}
