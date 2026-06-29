/** Quadratic bezier arc between two lat/lng points for hub-and-spoke map lines. */
export function createConnectionArc(
  start: [number, number],
  end: [number, number],
): [number, number][] {
  const [lat1, lng1] = start
  const [lat2, lng2] = end
  const steps = 56

  const midLat = (lat1 + lat2) / 2
  const midLng = (lng1 + lng2) / 2
  const span = Math.hypot(lat2 - lat1, lng2 - lng1)
  const bulge = Math.min(span * 0.22, 16)

  const ctrlLat = midLat + bulge
  const ctrlLng = midLng - (lng2 - lng1) * 0.1

  const points: [number, number][] = []
  for (let i = 0; i <= steps; i++) {
    const t = i / steps
    const lat = (1 - t) ** 2 * lat1 + 2 * (1 - t) * t * ctrlLat + t ** 2 * lat2
    const lng = (1 - t) ** 2 * lng1 + 2 * (1 - t) * t * ctrlLng + t ** 2 * lng2
    points.push([lat, lng])
  }

  return points
}
