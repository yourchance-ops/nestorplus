import { telemetryService } from '@/services/telemetryService'

export function createAttemptId() {
  return (
    crypto.randomUUID?.() ??
    Array.from(crypto.getRandomValues(new Uint8Array(16)), (byte) =>
      byte.toString(16).padStart(2, '0'),
    ).join('')
  )
}

export function useActivityTelemetry(activityId: () => string) {
  let attemptId = createAttemptId()
  let completed = false
  const counts = new Map<number, number>()

  function send(eventName: string, payload?: Record<string, unknown>) {
    void telemetryService.sendEvent(eventName, { activityId: activityId(), attemptId, ...payload })
  }

  function complete(eventName: string, payload?: Record<string, unknown>) {
    if (completed) return
    completed = true
    send(eventName, payload)
  }

  function newAttempt() {
    attemptId = createAttemptId()
    completed = false
    counts.clear()
  }

  function restart(eventName: string) {
    send(eventName)
    newAttempt()
  }

  function nextNumber(itemId: number) {
    const count = (counts.get(itemId) ?? 0) + 1
    counts.set(itemId, count)
    return count
  }

  return { send, complete, newAttempt, restart, nextNumber }
}
