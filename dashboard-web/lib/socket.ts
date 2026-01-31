import { Tourist, Incident } from '@/lib/types';

type EventCallback = (data: any) => void;

class MockSocketService {
  private listeners: Map<string, EventCallback[]> = new Map();
  private intervalId: NodeJS.Timeout | null = null;

  on(event: string, callback: EventCallback) {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, []);
    }
    this.listeners.get(event)!.push(callback);
  }

  emit(event: string, data: any) {
    const callbacks = this.listeners.get(event) || [];
    callbacks.forEach(callback => callback(data));
  }

  startSimulation(tourists: Tourist[]) {
    if (this.intervalId) return;

    this.intervalId = setInterval(() => {
      const randomTourist = tourists[Math.floor(Math.random() * tourists.length)];
      
      const updatedLocation = {
        ...randomTourist.location,
        lat: randomTourist.location.lat + (Math.random() - 0.5) * 0.001,
        lng: randomTourist.location.lng + (Math.random() - 0.5) * 0.001,
      };

      this.emit('location:update', {
        touristId: randomTourist.id,
        location: updatedLocation,
        timestamp: new Date().toISOString(),
      });

      if (Math.random() < 0.05) {
        const shouldPanic = Math.random() < 0.3;
        if (shouldPanic) {
          this.emit('panic:trigger', {
            touristId: randomTourist.id,
            location: updatedLocation,
            timestamp: new Date().toISOString(),
          });
        }
      }
    }, 3000);
  }

  stopSimulation() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }

  disconnect() {
    this.stopSimulation();
    this.listeners.clear();
  }
}

export const mockSocket = new MockSocketService();
