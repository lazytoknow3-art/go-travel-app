'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { Tourist } from '@/lib/types';
import { generateMockTourists } from '@/mock/data';
import { mockSocket } from '@/lib/socket';
import TouristPanel from '@/components/TouristPanel';
import { Card } from '@/components/ui/card';
import { Users, AlertTriangle, Shield, Activity } from 'lucide-react';

const LiveMap = dynamic(() => import('@/components/LiveMap'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center bg-gray-100">
      <div className="text-gray-500">Loading map...</div>
    </div>
  ),
});

export default function MapPage() {
  const [tourists, setTourists] = useState<Tourist[]>([]);
  const [selectedTourist, setSelectedTourist] = useState<Tourist | null>(null);
  const [stats, setStats] = useState({
    total: 0,
    safe: 0,
    warning: 0,
    panic: 0,
  });

  useEffect(() => {
    const initialTourists = generateMockTourists(16);
    setTourists(initialTourists);
    updateStats(initialTourists);

    mockSocket.on('location:update', (data: any) => {
      setTourists((prev) =>
        prev.map((t) =>
          t.id === data.touristId
            ? { ...t, location: data.location, lastUpdate: data.timestamp }
            : t
        )
      );
    });

    mockSocket.on('panic:trigger', (data: any) => {
      setTourists((prev) =>
        prev.map((t) =>
          t.id === data.touristId
            ? { ...t, status: 'panic', safetyScore: Math.floor(Math.random() * 30) + 20 }
            : t
        )
      );
    });

    mockSocket.startSimulation(initialTourists);

    return () => {
      mockSocket.stopSimulation();
    };
  }, []);

  useEffect(() => {
    updateStats(tourists);
    if (selectedTourist) {
      const updated = tourists.find((t) => t.id === selectedTourist.id);
      if (updated) {
        setSelectedTourist(updated);
      }
    }
  }, [tourists, selectedTourist]);

  const updateStats = (touristList: Tourist[]) => {
    setStats({
      total: touristList.length,
      safe: touristList.filter((t) => t.status === 'safe').length,
      warning: touristList.filter((t) => t.status === 'warning').length,
      panic: touristList.filter((t) => t.status === 'panic').length,
    });
  };

  const statCards = [
    { label: 'Total Tourists', value: stats.total, icon: Users, color: 'text-blue-600' },
    { label: 'Safe', value: stats.safe, icon: Shield, color: 'text-green-600' },
    { label: 'Warning', value: stats.warning, icon: AlertTriangle, color: 'text-yellow-600' },
    { label: 'Panic Alerts', value: stats.panic, icon: Activity, color: 'text-red-600' },
  ];

  return (
    <div className="h-[calc(100vh-4rem)] flex flex-col">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4">
        {statCards.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label} className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">{stat.label}</p>
                  <p className="text-2xl font-bold mt-1">{stat.value}</p>
                </div>
                <Icon className={`h-8 w-8 ${stat.color}`} />
              </div>
            </Card>
          );
        })}
      </div>

      <div className="flex-1 relative">
        <LiveMap tourists={tourists} onTouristSelect={setSelectedTourist} />
        <TouristPanel tourist={selectedTourist} onClose={() => setSelectedTourist(null)} />
      </div>
    </div>
  );
}
