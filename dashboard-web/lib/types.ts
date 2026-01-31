export type TouristStatus = 'safe' | 'warning' | 'panic';

export interface Tourist {
  id: string;
  name: string;
  country: string;
  location: {
    lat: number;
    lng: number;
  };
  status: TouristStatus;
  safetyScore: number;
  lastUpdate: string;
  phoneNumber: string;
  emergencyContact: string;
}

export interface Incident {
  id: string;
  touristId: string;
  touristName: string;
  type: 'panic' | 'sos' | 'medical' | 'theft';
  location: {
    lat: number;
    lng: number;
  };
  timestamp: string;
  status: 'pending' | 'accepted' | 'resolved';
  acceptedBy?: string;
  description: string;
}

export interface AnalyticsData {
  totalTourists: number;
  activeTourists: number;
  panicAlerts: number;
  resolvedIncidents: number;
  averageSafetyScore: number;
}
