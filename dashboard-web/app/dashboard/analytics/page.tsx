'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { generateMockTourists, generateMockIncidents, generateMockAnalytics } from '@/mock/data';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { Users, AlertTriangle, CheckCircle, TrendingUp } from 'lucide-react';

export default function AnalyticsPage() {
  const [analytics, setAnalytics] = useState({
    totalTourists: 0,
    activeTourists: 0,
    panicAlerts: 0,
    resolvedIncidents: 0,
    averageSafetyScore: 0,
  });

  useEffect(() => {
    const tourists = generateMockTourists(16);
    const incidents = generateMockIncidents(tourists);
    const analyticsData = generateMockAnalytics(tourists, incidents);
    setAnalytics(analyticsData);
  }, []);

  const statusData = [
    { name: 'Safe', value: 11, color: '#22c55e' },
    { name: 'Warning', value: 3, color: '#eab308' },
    { name: 'Panic', value: 2, color: '#ef4444' },
  ];

  const hourlyData = [
    { hour: '00:00', incidents: 1 },
    { hour: '04:00', incidents: 0 },
    { hour: '08:00', incidents: 2 },
    { hour: '12:00', incidents: 4 },
    { hour: '16:00', incidents: 3 },
    { hour: '20:00', incidents: 2 },
  ];

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Analytics Dashboard</h1>
        <p className="text-gray-600 mt-2">Overview of tourist safety metrics</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Tourists</p>
                <p className="text-3xl font-bold mt-2">{analytics.totalTourists}</p>
              </div>
              <Users className="h-10 w-10 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Active Tourists</p>
                <p className="text-3xl font-bold mt-2">{analytics.activeTourists}</p>
              </div>
              <TrendingUp className="h-10 w-10 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Panic Alerts</p>
                <p className="text-3xl font-bold mt-2">{analytics.panicAlerts}</p>
              </div>
              <AlertTriangle className="h-10 w-10 text-red-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Resolved Today</p>
                <p className="text-3xl font-bold mt-2">{analytics.resolvedIncidents}</p>
              </div>
              <CheckCircle className="h-10 w-10 text-green-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Tourist Status Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={statusData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Incidents by Hour</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={hourlyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="hour" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="incidents" fill="#3b82f6" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Average Safety Score</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-4">
            <div className="flex-1">
              <div className="h-8 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-red-500 via-yellow-500 to-green-500 transition-all"
                  style={{ width: `${analytics.averageSafetyScore}%` }}
                />
              </div>
            </div>
            <div className="text-3xl font-bold">{analytics.averageSafetyScore}/100</div>
          </div>
          <p className="text-sm text-gray-600 mt-2">
            Overall safety score across all monitored tourists
          </p>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-r from-blue-50 to-indigo-50">
        <CardHeader>
          <CardTitle>Safety Heatmap (Mock)</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-8 gap-2">
            {Array.from({ length: 64 }).map((_, i) => {
              const intensity = Math.random();
              const color =
                intensity > 0.7
                  ? 'bg-red-500'
                  : intensity > 0.4
                  ? 'bg-yellow-500'
                  : 'bg-green-500';
              return (
                <div
                  key={i}
                  className={`h-12 rounded ${color} opacity-${Math.floor(intensity * 100)}`}
                  title={`Zone ${i + 1}: ${(intensity * 100).toFixed(0)}% risk`}
                />
              );
            })}
          </div>
          <p className="text-sm text-gray-600 mt-4">
            Color-coded risk zones based on historical incident data
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
