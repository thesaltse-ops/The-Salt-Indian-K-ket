export type TravelModeKey = 'DRIVING' | 'TRANSIT' | 'WALKING' | 'BICYCLING';

export interface TravelModeOption {
  value: TravelModeKey;
  label: string;
}

export const TRAVEL_MODE_OPTIONS: TravelModeOption[] = [
  { value: 'DRIVING', label: 'Bil' },
  { value: 'TRANSIT', label: 'Kollektivt' },
  { value: 'WALKING', label: 'Promenad' },
  { value: 'BICYCLING', label: 'Cykel' },
];

export function buildGoogleMapsDirectionsUrl(
  destinationAddress: string,
  placeId?: string | null,
  originQuery?: string | null,
  travelMode?: TravelModeKey
): string {
  const params = new URLSearchParams({
    api: '1',
    destination: destinationAddress.trim() || 'Karmstolsvägen 2, Enskede, Stockholm',
  });

  if (placeId && placeId.trim()) {
    params.set('destination_place_id', placeId.trim());
  }

  if (originQuery && originQuery.trim()) {
    params.set('origin', originQuery.trim());
  }

  if (travelMode) {
    const modeMap: Record<TravelModeKey, string> = {
      DRIVING: 'driving',
      TRANSIT: 'transit',
      WALKING: 'walking',
      BICYCLING: 'bicycling',
    };
    params.set('travelmode', modeMap[travelMode]);
  }

  return `https://www.google.com/maps/dir/?${params.toString()}`;
}

export function formatDistanceMeters(meters?: number | null): string {
  if (typeof meters !== 'number' || !Number.isFinite(meters) || meters < 0) {
    return '';
  }
  if (meters < 1000) {
    return `${Math.round(meters)} m`;
  }
  const km = meters / 1000;
  return `${km.toFixed(1).replace('.', ',')} km`;
}

export function formatDurationMillis(millis?: number | null): string {
  if (typeof millis !== 'number' || !Number.isFinite(millis) || millis <= 0) {
    return '';
  }
  const totalMinutes = Math.max(1, Math.round(millis / 60000));
  if (totalMinutes < 60) {
    return `${totalMinutes} min`;
  }
  const hours = Math.floor(totalMinutes / 60);
  const mins = totalMinutes % 60;
  return mins > 0 ? `${hours} tim ${mins} min` : `${hours} tim`;
}

export function isQuotaExceededError(err: unknown): boolean {
  if (!err) return false;
  const text =
    typeof err === 'string'
      ? err
      : err instanceof Error
        ? `${err.name} ${err.message}`
        : JSON.stringify(err);
  const normalized = text.toUpperCase();
  return (
    normalized.includes('RESOURCE_EXHAUSTED') ||
    normalized.includes('OVER_QUERY_LIMIT') ||
    normalized.includes('OVERQUOTAMAPERROR') ||
    normalized.includes('QUOTAEXCEEDEDERROR') ||
    normalized.includes('QUOTA_EXCEEDED')
  );
}
