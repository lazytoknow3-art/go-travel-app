export interface Location {
  latitude: number;
  longitude: number;
}

class MockLocationService {
  private currentLocation: Location = {
    latitude: 11.0168,
    longitude: 76.9558,
  };

  async getCurrentLocation(): Promise<Location> {
    this.currentLocation = {
      latitude: this.currentLocation.latitude + (Math.random() - 0.5) * 0.001,
      longitude: this.currentLocation.longitude + (Math.random() - 0.5) * 0.001,
    };
    return this.currentLocation;
  }

  watchLocation(callback: (location: Location) => void): NodeJS.Timeout {
    return setInterval(async () => {
      const location = await this.getCurrentLocation();
      callback(location);
    }, 5000);
  }

  stopWatching(intervalId: NodeJS.Timeout): void {
    clearInterval(intervalId);
  }
}

export const locationService = new MockLocationService();
