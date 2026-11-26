import api from './api'
import { authService } from './auth'

class TelemetryService {
  /**
   * Sends a telemetry event to the REST endpoint
   * @param eventName - Name of the telemetry event
   * @param payload - Additional data to send with the event
   */
  public async sendEvent(eventName: string, payload?: Record<string, unknown>): Promise<void> {
    if (!authService.isLoggedIn() || authService.isAnonymous()) {
      return
    }

    const eventPayload = {
      type: eventName,
      ...(payload || {}),
    }

    try {
      await api.post('event', eventPayload, {
        headers: {
          'Content-Type': 'application/json',
        },
      })
    } catch (error) {
      console.error('Failed to send telemetry event:', error)
    }
  }
}

export const telemetryService = new TelemetryService()
