type EventCallback = (data: any) => void;

class MockSocketService {
  private listeners: Map<string, EventCallback[]> = new Map();

  on(event: string, callback: EventCallback) {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, []);
    }
    this.listeners.get(event)!.push(callback);
  }

  emit(event: string, data: any) {
    const callbacks = this.listeners.get(event) || [];
    callbacks.forEach(callback => callback(data));
    
    console.log(`[Socket] Emitting ${event}:`, data);
  }

  sendPanicAlert(location: { latitude: number; longitude: number }) {
    this.emit('panic:send', {
      location,
      timestamp: new Date().toISOString(),
      status: 'triggered',
    });
  }

  updateLocation(location: { latitude: number; longitude: number }) {
    this.emit('location:send', {
      location,
      timestamp: new Date().toISOString(),
    });
  }

  disconnect() {
    this.listeners.clear();
  }
}

export const mockSocket = new MockSocketService();
