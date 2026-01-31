import { Tourist, Incident, AnalyticsData } from '@/lib/types';

const TOURIST_NAMES = [
  'John Smith', 'Emma Johnson', 'Carlos Rodriguez', 'Yuki Tanaka',
  'Sophie Martin', 'Ahmed Hassan', 'Isabella Rossi', 'Lars Andersen',
  'Priya Patel', 'Oliver Brown', 'Maria Garcia', 'Chen Wei',
  'Anna Kowalski', 'James Wilson', 'Fatima Ali', 'Marco Silva'
];

const COUNTRIES = [
  'USA', 'UK', 'Spain', 'Japan', 'France', 'Egypt', 'Italy', 'Denmark',
  'India', 'Australia', 'Mexico', 'China', 'Poland', 'Canada', 'UAE', 'Brazil'
];

const BASE_LAT = 11.0168;
const BASE_LNG = 76.9558;
const SPREAD = 0.05;

export const generateMockTourists = (count: number = 16): Tourist[] => {
  return TOURIST_NAMES.slice(0, count).map((name, index) => ({
    id: `tourist-${index + 1}`,
    name,
    country: COUNTRIES[index],
    location: {
      lat: BASE_LAT + (Math.random() - 0.5) * SPREAD,
      lng: BASE_LNG + (Math.random() - 0.5) * SPREAD,
    },
    status: index < 2 ? 'panic' : index < 5 ? 'warning' : 'safe',
    safetyScore: index < 2 ? Math.floor(Math.random() * 30) + 20 : 
                 index < 5 ? Math.floor(Math.random() * 20) + 50 : 
                 Math.floor(Math.random() * 20) + 75,
    lastUpdate: new Date(Date.now() - Math.random() * 300000).toISOString(),
    phoneNumber: `+${Math.floor(Math.random() * 900000000) + 100000000}`,
    emergencyContact: `+${Math.floor(Math.random() * 900000000) + 100000000}`,
  }));
};

export const generateMockIncidents = (tourists: Tourist[]): Incident[] => {
  const panicTourists = tourists.filter(t => t.status === 'panic');
  
  return panicTourists.map((tourist, index) => ({
    id: `incident-${index + 1}`,
    touristId: tourist.id,
    touristName: tourist.name,
    type: Math.random() > 0.5 ? 'panic' : 'sos',
    location: tourist.location,
    timestamp: new Date(Date.now() - Math.random() * 600000).toISOString(),
    status: index === 0 ? 'pending' : 'accepted',
    acceptedBy: index === 0 ? undefined : 'Officer Smith',
    description: `Emergency alert triggered by ${tourist.name}`,
  }));
};

export const generateMockAnalytics = (tourists: Tourist[], incidents: Incident[]): AnalyticsData => {
  return {
    totalTourists: tourists.length,
    activeTourists: tourists.filter(t => {
      const lastUpdate = new Date(t.lastUpdate);
      const now = new Date();
      return (now.getTime() - lastUpdate.getTime()) < 600000;
    }).length,
    panicAlerts: tourists.filter(t => t.status === 'panic').length,
    resolvedIncidents: incidents.filter(i => i.status === 'resolved').length,
    averageSafetyScore: Math.round(
      tourists.reduce((sum, t) => sum + t.safetyScore, 0) / tourists.length
    ),
  };
};
