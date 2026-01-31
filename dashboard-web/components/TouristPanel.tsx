'use client';

import { Tourist } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { X, Phone, User, MapPin, Clock, Shield, AlertCircle } from 'lucide-react';

interface TouristPanelProps {
  tourist: Tourist | null;
  onClose: () => void;
}

export default function TouristPanel({ tourist, onClose }: TouristPanelProps) {
  if (!tourist) return null;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'safe':
        return 'success';
      case 'warning':
        return 'warning';
      case 'panic':
        return 'destructive';
      default:
        return 'default';
    }
  };

  return (
    <Card className="absolute top-4 right-4 w-80 z-[1000] shadow-xl">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <CardTitle className="text-lg">Tourist Details</CardTitle>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center space-x-3">
          <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
            <User className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold text-base">{tourist.name}</h3>
            <p className="text-sm text-gray-500">{tourist.country}</p>
          </div>
        </div>

        <div className="space-y-3 pt-2">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-600">Status</span>
            <Badge variant={getStatusColor(tourist.status)}>
              {tourist.status.toUpperCase()}
            </Badge>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-600">Safety Score</span>
            <div className="flex items-center space-x-2">
              <Shield className="h-4 w-4 text-primary" />
              <span className="font-semibold">{tourist.safetyScore}/100</span>
            </div>
          </div>

          <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
            <div
              className={`h-full transition-all ${
                tourist.safetyScore >= 70
                  ? 'bg-green-500'
                  : tourist.safetyScore >= 50
                  ? 'bg-yellow-500'
                  : 'bg-red-500'
              }`}
              style={{ width: `${tourist.safetyScore}%` }}
            />
          </div>
        </div>

        <div className="space-y-2 pt-2 border-t">
          <div className="flex items-start space-x-2">
            <Phone className="h-4 w-4 mt-0.5 text-gray-500" />
            <div>
              <p className="text-xs text-gray-500">Phone Number</p>
              <p className="text-sm font-medium">{tourist.phoneNumber}</p>
            </div>
          </div>

          <div className="flex items-start space-x-2">
            <AlertCircle className="h-4 w-4 mt-0.5 text-gray-500" />
            <div>
              <p className="text-xs text-gray-500">Emergency Contact</p>
              <p className="text-sm font-medium">{tourist.emergencyContact}</p>
            </div>
          </div>

          <div className="flex items-start space-x-2">
            <MapPin className="h-4 w-4 mt-0.5 text-gray-500" />
            <div>
              <p className="text-xs text-gray-500">Location</p>
              <p className="text-sm font-medium">
                {tourist.location.lat.toFixed(4)}, {tourist.location.lng.toFixed(4)}
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-2">
            <Clock className="h-4 w-4 mt-0.5 text-gray-500" />
            <div>
              <p className="text-xs text-gray-500">Last Update</p>
              <p className="text-sm font-medium">
                {new Date(tourist.lastUpdate).toLocaleString()}
              </p>
            </div>
          </div>
        </div>

        {tourist.status === 'panic' && (
          <div className="pt-2">
            <Button variant="destructive" className="w-full" size="sm">
              <AlertCircle className="h-4 w-4 mr-2" />
              Respond to Emergency
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
