'use client';

import { useEffect, useState } from 'react';
import { Incident, Tourist } from '@/lib/types';
import { generateMockTourists, generateMockIncidents } from '@/mock/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { AlertTriangle, Clock, MapPin, CheckCircle, User } from 'lucide-react';

export default function IncidentsPage() {
  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [tourists, setTourists] = useState<Tourist[]>([]);

  useEffect(() => {
    const mockTourists = generateMockTourists(16);
    const mockIncidents = generateMockIncidents(mockTourists);
    setTourists(mockTourists);
    setIncidents(mockIncidents);
  }, []);

  const handleAccept = (incidentId: string) => {
    setIncidents((prev) =>
      prev.map((inc) =>
        inc.id === incidentId
          ? { ...inc, status: 'accepted', acceptedBy: 'Current Officer' }
          : inc
      )
    );
  };

  const handleResolve = (incidentId: string) => {
    setIncidents((prev) =>
      prev.map((inc) => (inc.id === incidentId ? { ...inc, status: 'resolved' } : inc))
    );
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return <Badge variant="warning">Pending</Badge>;
      case 'accepted':
        return <Badge variant="default">Accepted</Badge>;
      case 'resolved':
        return <Badge variant="success">Resolved</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
  };

  const getTypeBadge = (type: string) => {
    switch (type) {
      case 'panic':
        return <Badge variant="destructive">Panic</Badge>;
      case 'sos':
        return <Badge variant="destructive">SOS</Badge>;
      case 'medical':
        return <Badge variant="warning">Medical</Badge>;
      case 'theft':
        return <Badge variant="warning">Theft</Badge>;
      default:
        return <Badge>{type}</Badge>;
    }
  };

  const pendingIncidents = incidents.filter((i) => i.status === 'pending');
  const activeIncidents = incidents.filter((i) => i.status === 'accepted');
  const resolvedIncidents = incidents.filter((i) => i.status === 'resolved');

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Incident Management</h1>
        <p className="text-gray-600 mt-2">Monitor and respond to tourist emergencies</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <AlertTriangle className="h-10 w-10 mx-auto text-red-600 mb-2" />
              <p className="text-3xl font-bold">{pendingIncidents.length}</p>
              <p className="text-sm text-gray-600">Pending Alerts</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <Clock className="h-10 w-10 mx-auto text-blue-600 mb-2" />
              <p className="text-3xl font-bold">{activeIncidents.length}</p>
              <p className="text-sm text-gray-600">Active Incidents</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <CheckCircle className="h-10 w-10 mx-auto text-green-600 mb-2" />
              <p className="text-3xl font-bold">{resolvedIncidents.length}</p>
              <p className="text-sm text-gray-600">Resolved Today</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {pendingIncidents.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center text-red-600">
              <AlertTriangle className="h-5 w-5 mr-2" />
              Pending Incidents
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {pendingIncidents.map((incident) => (
              <div
                key={incident.id}
                className="p-4 border border-red-200 bg-red-50 rounded-lg space-y-3"
              >
                <div className="flex items-start justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <User className="h-4 w-4 text-gray-600" />
                      <span className="font-semibold">{incident.touristName}</span>
                      {getTypeBadge(incident.type)}
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <MapPin className="h-4 w-4" />
                      <span>
                        {incident.location.lat.toFixed(4)}, {incident.location.lng.toFixed(4)}
                      </span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <Clock className="h-4 w-4" />
                      <span>{new Date(incident.timestamp).toLocaleString()}</span>
                    </div>
                  </div>
                  {getStatusBadge(incident.status)}
                </div>
                <p className="text-sm text-gray-700">{incident.description}</p>
                <Button onClick={() => handleAccept(incident.id)} size="sm" className="w-full">
                  Accept Incident
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {activeIncidents.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Clock className="h-5 w-5 mr-2" />
              Active Incidents
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {activeIncidents.map((incident) => (
              <div key={incident.id} className="p-4 border rounded-lg space-y-3">
                <div className="flex items-start justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <User className="h-4 w-4 text-gray-600" />
                      <span className="font-semibold">{incident.touristName}</span>
                      {getTypeBadge(incident.type)}
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <MapPin className="h-4 w-4" />
                      <span>
                        {incident.location.lat.toFixed(4)}, {incident.location.lng.toFixed(4)}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500">
                      Accepted by: {incident.acceptedBy}
                    </p>
                  </div>
                  {getStatusBadge(incident.status)}
                </div>
                <Button
                  onClick={() => handleResolve(incident.id)}
                  variant="outline"
                  size="sm"
                  className="w-full"
                >
                  Mark as Resolved
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {resolvedIncidents.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center text-green-600">
              <CheckCircle className="h-5 w-5 mr-2" />
              Resolved Incidents
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {resolvedIncidents.map((incident) => (
              <div
                key={incident.id}
                className="p-3 border border-green-200 bg-green-50 rounded-lg flex items-center justify-between"
              >
                <div>
                  <p className="font-medium">{incident.touristName}</p>
                  <p className="text-xs text-gray-600">
                    {new Date(incident.timestamp).toLocaleString()}
                  </p>
                </div>
                {getStatusBadge(incident.status)}
              </div>
            ))}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
