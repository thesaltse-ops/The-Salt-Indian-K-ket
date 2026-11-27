/// <reference types="google.maps" />
import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  APILoadingStatus,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { Clock, ExternalLink, Loader2, MapPin, Navigation, Phone, RotateCcw } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/menuData';
import {
  TRAVEL_MODE_OPTIONS,
  TravelModeKey,
  buildGoogleMapsDirectionsUrl,
  formatDistanceMeters,
  formatDurationMillis,
  isQuotaExceededError,
} from '../utils/locationHelpers';

const USAGE_ATTRIBUTION_IDS = ['gmp_mcp_codeassist_v1_aistudio'];

interface ResolvedRestaurantPlace {
  placeId: string;
  displayName: string;
  formattedAddress: string;
  location: google.maps.LatLngLiteral;
  viewport: google.maps.LatLngBounds | null;
  placeInstance: google.maps.places.Place;
}

interface RouteRequestState {
  origin: string | google.maps.LatLngLiteral;
  originLabel: string;
  travelMode: TravelModeKey;
  nonce: number;
}

interface RouteSummaryState {
  distanceText: string;
  durationText: string;
  originPosition: google.maps.LatLngLiteral | null;
}

interface RouteLayerProps {
  destination: ResolvedRestaurantPlace;
  routeRequest: RouteRequestState | null;
  onRouteResolved: (summary: RouteSummaryState) => void;
  onRouteError: (message: string) => void;
  onRouteLoadingChange: (loading: boolean) => void;
}

function RouteLayer({
  destination,
  routeRequest,
  onRouteResolved,
  onRouteError,
  onRouteLoadingChange,
}: RouteLayerProps) {
  const map = useMap();
  const routesLib = useMapsLibrary('routes');
  const coreLib = useMapsLibrary('core');
  const polylinesRef = useRef<google.maps.Polyline[]>([]);
  const [originPosition, setOriginPosition] = useState<google.maps.LatLngLiteral | null>(null);

  const clearPolylines = useCallback(() => {
    for (const line of polylinesRef.current) {
      line.setMap(null);
    }
    polylinesRef.current = [];
  }, []);

  useEffect(() => {
    if (!routeRequest) {
      clearPolylines();
      setOriginPosition(null);
      return;
    }
    if (!map || !routesLib || !coreLib) return;

    let cancelled = false;
    onRouteLoadingChange(true);
    onRouteError('');
    clearPolylines();

    const run = async () => {
      try {
        const { routes } = await routesLib.Route.computeRoutes({
          origin: routeRequest.origin,
          destination: destination.placeInstance || destination.location,
          travelMode: routeRequest.travelMode,
          fields: ['path', 'distanceMeters', 'durationMillis', 'viewport', 'localizedValues'],
          language: 'sv',
          region: 'SE',
          internalUsageAttributionIds: USAGE_ATTRIBUTION_IDS,
        });

        if (cancelled) return;

        if (!routes || routes.length === 0) {
          onRouteError(
            'Ingen rutt hittades från den angivna startplatsen. Prova en annan adress eller öppna Google Maps direkt.'
          );
          return;
        }

        const primaryRoute = routes[0];
        const created = primaryRoute.createPolylines({
          polylineOptions: {
            map,
            strokeColor: '#D4AF37',
            strokeOpacity: 0.95,
            strokeWeight: 5,
          },
        });
        polylinesRef.current = created;

        const firstPoint = primaryRoute.path?.[0];
        const startLatLng = firstPoint
          ? { lat: firstPoint.lat, lng: firstPoint.lng }
          : typeof routeRequest.origin === 'object'
            ? routeRequest.origin
            : null;
        setOriginPosition(startLatLng);

        if (primaryRoute.viewport) {
          map.fitBounds(primaryRoute.viewport, 48);
        } else if (primaryRoute.path && primaryRoute.path.length > 0) {
          const bounds = new coreLib.LatLngBounds();
          for (const pt of primaryRoute.path) {
            bounds.extend({ lat: pt.lat, lng: pt.lng });
          }
          bounds.extend(destination.location);
          map.fitBounds(bounds, 48);
        }

        const distanceText =
          primaryRoute.localizedValues?.distance || formatDistanceMeters(primaryRoute.distanceMeters);
        const durationText =
          primaryRoute.localizedValues?.duration ||
          formatDurationMillis(primaryRoute.durationMillis);

        onRouteResolved({
          distanceText,
          durationText,
          originPosition: startLatLng,
        });
      } catch (err) {
        if (cancelled) return;
        if (isQuotaExceededError(err)) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        onRouteError(
          'Kunde inte beräkna vägbeskrivning just nu. Använd knappen för att öppna Google Maps direkt.'
        );
      } finally {
        if (!cancelled) {
          onRouteLoadingChange(false);
        }
      }
    };

    void run();

    return () => {
      cancelled = true;
      clearPolylines();
    };
  }, [
    clearPolylines,
    coreLib,
    destination,
    map,
    onRouteError,
    onRouteLoadingChange,
    onRouteResolved,
    routeRequest,
    routesLib,
  ]);

  if (!originPosition) return null;

  return (
    <AdvancedMarker
      position={originPosition}
      title={routeRequest?.originLabel || 'Startplats'}
    >
      <Pin background="#1F1A14" borderColor="#D4AF37" glyphColor="#F5EFE6" scale={0.9} />
    </AdvancedMarker>
  );
}

interface RestaurantMapCanvasProps {
  resolvedPlace: ResolvedRestaurantPlace | null;
  placeLoading: boolean;
  placeError: string;
  routeRequest: RouteRequestState | null;
  onPlaceResolved: (place: ResolvedRestaurantPlace) => void;
  onPlaceLoadingChange: (loading: boolean) => void;
  onPlaceError: (message: string) => void;
  onRouteResolved: (summary: RouteSummaryState) => void;
  onRouteError: (message: string) => void;
  onRouteLoadingChange: (loading: boolean) => void;
  directionsUrl: string;
}

function RestaurantMapCanvas({
  resolvedPlace,
  placeLoading,
  placeError,
  routeRequest,
  onPlaceResolved,
  onPlaceLoadingChange,
  onPlaceError,
  onRouteResolved,
  onRouteError,
  onRouteLoadingChange,
  directionsUrl,
}: RestaurantMapCanvasProps) {
  const apiStatus = useApiLoadingStatus();
  const placesLib = useMapsLibrary('places');
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infoOpen, setInfoOpen] = useState(true);
  const hasSearchedRef = useRef(false);

  useEffect(() => {
    if (apiStatus === APILoadingStatus.AUTH_FAILURE || apiStatus === APILoadingStatus.FAILED) {
      window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
      onPlaceLoadingChange(false);
      onPlaceError(
        'Kartan kunde inte laddas just nu. Öppna vägbeskrivningen direkt i Google Maps nedan.'
      );
    }
  }, [apiStatus, onPlaceError, onPlaceLoadingChange]);

  useEffect(() => {
    if (!placesLib || hasSearchedRef.current) return;
    hasSearchedRef.current = true;

    let cancelled = false;
    onPlaceLoadingChange(true);
    onPlaceError('');

    const lookupRestaurant = async () => {
      try {
        const queryCandidates = [
          RESTAURANT_INFO.placesQuery,
          RESTAURANT_INFO.placesFallbackQuery,
        ];

        let matchedPlace: google.maps.places.Place | null = null;

        for (const query of queryCandidates) {
          const { places } = await placesLib.Place.searchByText({
            textQuery: query,
            fields: ['id', 'displayName', 'formattedAddress', 'location', 'viewport'],
            language: 'sv',
            region: 'SE',
            maxResultCount: 1,
            internalUsageAttributionIds: USAGE_ATTRIBUTION_IDS,
          });
          if (places && places.length > 0 && places[0].location) {
            matchedPlace = places[0];
            break;
          }
        }

        if (cancelled) return;

        if (!matchedPlace || !matchedPlace.location) {
          onPlaceError(
            'Kunde inte hämta kartpositionen automatiskt. Öppna Google Maps direkt för vägbeskrivning.'
          );
          return;
        }

        const loc = matchedPlace.location;
        onPlaceResolved({
          placeId: matchedPlace.id || '',
          displayName: matchedPlace.displayName || RESTAURANT_INFO.name,
          formattedAddress: matchedPlace.formattedAddress || RESTAURANT_INFO.fullAddress,
          location: { lat: loc.lat(), lng: loc.lng() },
          viewport: matchedPlace.viewport ?? null,
          placeInstance: matchedPlace,
        });
      } catch (err) {
        if (cancelled) return;
        if (isQuotaExceededError(err)) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        onPlaceError(
          'Kartan kunde inte hämtas just nu. Använd knappen nedan för direkt vägbeskrivning i Google Maps.'
        );
      } finally {
        if (!cancelled) {
          onPlaceLoadingChange(false);
        }
      }
    };

    void lookupRestaurant();

    return () => {
      cancelled = true;
    };
  }, [onPlaceError, onPlaceLoadingChange, onPlaceResolved, placesLib]);

  if (placeError) {
    return (
      <div className="flex h-full flex-col items-center justify-center bg-[#120F0B] p-8 text-center">
        <MapPin className="h-9 w-9 text-[#D4AF37]" aria-hidden="true" />
        <p className="mt-4 font-display text-2xl font-semibold text-[#F5EFE6]">
          {RESTAURANT_INFO.name}
        </p>
        <p className="mt-1 text-sm text-[#D7CEBE]">{RESTAURANT_INFO.fullAddress}</p>
        <p className="mt-3 max-w-md text-xs leading-relaxed text-[#B7AC9A]">{placeError}</p>
        <a
          href={directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-sm border border-[#EBD282]/60 bg-gradient-to-b from-[#E1C158] to-[#B78E23] px-5 py-2.5 text-sm font-semibold text-[#090807] transition-transform duration-150 hover:-translate-y-0.5"
        >
          <span>Öppna i Google Maps</span>
          <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
        </a>
      </div>
    );
  }

  if (placeLoading || !resolvedPlace) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-3 bg-[#120F0B] p-8 text-center">
        <Loader2 className="h-7 w-7 animate-spin text-[#D4AF37]" aria-hidden="true" />
        <p className="text-sm text-[#B7AC9A]">Laddar karta för {RESTAURANT_INFO.fullAddress}...</p>
      </div>
    );
  }

  return (
    <GoogleMap
      mapId="DEMO_MAP_ID"
      defaultCenter={resolvedPlace.location}
      defaultZoom={15}
      gestureHandling="cooperative"
      mapTypeControl={false}
      streetViewControl={true}
      fullscreenControl={true}
      internalUsageAttributionIds={USAGE_ATTRIBUTION_IDS}
      style={{ width: '100%', height: '100%' }}
    >
      <AdvancedMarker
        ref={markerRef}
        position={resolvedPlace.location}
        title={`${RESTAURANT_INFO.name} — ${RESTAURANT_INFO.fullAddress}`}
        onClick={() => setInfoOpen((prev) => !prev)}
      >
        <Pin background="#D4AF37" borderColor="#785A10" glyphColor="#090807" scale={1.15} />
      </AdvancedMarker>

      {infoOpen && marker && (
        <InfoWindow
          anchor={marker}
          maxWidth={260}
          onCloseClick={() => setInfoOpen(false)}
        >
          <div className="p-1 text-left text-neutral-900">
            <p className="font-display text-lg font-semibold leading-tight text-neutral-950">
              {RESTAURANT_INFO.name}
            </p>
            <p className="text-xs font-medium text-neutral-600">{RESTAURANT_INFO.subtitle}</p>
            <p className="mt-2 text-xs leading-snug text-neutral-800">
              {resolvedPlace.formattedAddress}
            </p>
            <p className="mt-1 text-xs">
              <a
                href={RESTAURANT_INFO.phoneHref}
                className="font-medium text-amber-800 underline hover:text-amber-950"
              >
                {RESTAURANT_INFO.phoneDisplay}
              </a>
            </p>
            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold text-amber-900 underline hover:text-amber-950"
            >
              <span>Vägbeskrivning i Google Maps</span>
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>
        </InfoWindow>
      )}

      <RouteLayer
        destination={resolvedPlace}
        routeRequest={routeRequest}
        onRouteResolved={onRouteResolved}
        onRouteError={onRouteError}
        onRouteLoadingChange={onRouteLoadingChange}
      />
    </GoogleMap>
  );
}

export function LocationSection() {
  const apiKey = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined) || '';

  const [resolvedPlace, setResolvedPlace] = useState<ResolvedRestaurantPlace | null>(null);
  const [placeLoading, setPlaceLoading] = useState<boolean>(Boolean(apiKey));
  const [placeError, setPlaceError] = useState<string>('');

  const [originInput, setOriginInput] = useState<string>('');
  const [travelMode, setTravelMode] = useState<TravelModeKey>('DRIVING');
  const [routeRequest, setRouteRequest] = useState<RouteRequestState | null>(null);
  const [routeSummary, setRouteSummary] = useState<RouteSummaryState | null>(null);
  const [routeError, setRouteError] = useState<string>('');
  const [routeLoading, setRouteLoading] = useState<boolean>(false);
  const [geoLoading, setGeoLoading] = useState<boolean>(false);

  const directionsUrl = buildGoogleMapsDirectionsUrl(
    resolvedPlace?.formattedAddress || RESTAURANT_INFO.fullAddress,
    resolvedPlace?.placeId,
    originInput.trim() || null,
    travelMode
  );

  const handleOriginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = originInput.trim();
    if (!trimmed) {
      setRouteError('Ange en startadress eller använd din nuvarande plats.');
      return;
    }
    setRouteSummary(null);
    setRouteError('');
    setRouteRequest((prev) => ({
      origin: trimmed,
      originLabel: trimmed,
      travelMode,
      nonce: (prev?.nonce ?? 0) + 1,
    }));
  };

  const handleUseMyLocation = () => {
    if (!navigator.geolocation) {
      setRouteError('Din webbläsare stöder inte platsdelning. Skriv in en startadress istället.');
      return;
    }
    setGeoLoading(true);
    setRouteError('');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setGeoLoading(false);
        setRouteSummary(null);
        setOriginInput('');
        setRouteRequest((prev) => ({
          origin: { lat: pos.coords.latitude, lng: pos.coords.longitude },
          originLabel: 'Din nuvarande plats',
          travelMode,
          nonce: (prev?.nonce ?? 0) + 1,
        }));
      },
      () => {
        setGeoLoading(false);
        setRouteError(
          'Kunde inte hämta din plats. Kontrollera behörigheten eller ange en startadress.'
        );
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  const handleTravelModeChange = (mode: TravelModeKey) => {
    setTravelMode(mode);
    if (routeRequest) {
      setRouteSummary(null);
      setRouteError('');
      setRouteRequest((prev) =>
        prev
          ? {
              ...prev,
              travelMode: mode,
              nonce: prev.nonce + 1,
            }
          : null
      );
    }
  };

  const handleClearRoute = () => {
    setRouteRequest(null);
    setRouteSummary(null);
    setRouteError('');
  };

  return (
    <section
      id="kontakt"
      className="scroll-mt-20 border-b border-[#D4AF37]/20 bg-[#0B0A08] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-widest uppercase text-[#D4AF37]">
            Hitta Hit &amp; Kontakt
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-5xl font-semibold text-[#F5EFE6] [text-wrap:balance]">
            Välkommen till oss i Enskede
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#B7AC9A]">
            Besök oss på {RESTAURANT_INFO.fullAddress}, ring för bordsbokning och frågor eller
            planera din resväg direkt på kartan nedan.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Left Panel: Address, Phone, Hours & Route Planner */}
          <div className="flex flex-col justify-between rounded-sm border border-[#D4AF37]/30 bg-[#120F0B] p-6 sm:p-8 lg:col-span-5">
            <div className="space-y-6">
              <div className="space-y-4 border-b border-[#D4AF37]/20 pb-6">
                <div className="flex items-start gap-3.5">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#D4AF37]" aria-hidden="true" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#D4AF37]">Adress</p>
                    <p className="mt-1 font-display text-xl font-semibold text-[#F5EFE6]">
                      {RESTAURANT_INFO.streetAddress}
                    </p>
                    <p className="text-sm text-[#D7CEBE]">{RESTAURANT_INFO.cityArea}</p>
                    {resolvedPlace?.formattedAddress &&
                      resolvedPlace.formattedAddress !== RESTAURANT_INFO.fullAddress && (
                        <p className="mt-1 text-xs text-[#9E8E76]">
                          {resolvedPlace.formattedAddress}
                        </p>
                      )}
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#D4AF37]" aria-hidden="true" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#D4AF37]">Telefon</p>
                    <a
                      href={RESTAURANT_INFO.phoneHref}
                      className="mt-1 inline-flex min-h-[36px] items-center font-sans text-lg sm:text-xl font-semibold tracking-wide text-[#F5EFE6] tabular-nums transition-colors hover:text-[#EBD282] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
                    >
                      {RESTAURANT_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#D4AF37]" aria-hidden="true" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#D4AF37]">Lunchservering</p>
                    <p className="mt-1 text-sm text-[#D7CEBE] tabular-nums">
                      {RESTAURANT_INFO.lunchHours}
                    </p>
                  </div>
                </div>
              </div>

              {/* Interactive Route Planner */}
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-[#D4AF37]">
                  Vägbeskrivning till The Salt
                </p>

                <div
                  role="group"
                  aria-label="Välj färdsätt"
                  className="mt-3 grid grid-cols-2 gap-1.5 sm:grid-cols-4"
                >
                  {TRAVEL_MODE_OPTIONS.map((opt) => {
                    const active = travelMode === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => handleTravelModeChange(opt.value)}
                        className={`min-h-[38px] rounded-sm border px-2 py-1.5 text-xs font-medium transition-colors duration-100 focus-visible:outline-2 focus-visible:outline-[#D4AF37] ${
                          active
                            ? 'border-[#EBD282] bg-[#D4AF37] text-[#090807] font-semibold'
                            : 'border-[#D4AF37]/30 bg-[#090807] text-[#D7CEBE] hover:border-[#D4AF37] hover:text-[#EBD282]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>

                <form onSubmit={handleOriginSubmit} className="mt-3 space-y-2.5">
                  <label htmlFor="route-origin-input" className="sr-only">
                    Startadress för vägbeskrivning
                  </label>
                  <input
                    id="route-origin-input"
                    type="text"
                    value={originInput}
                    onChange={(e) => setOriginInput(e.target.value)}
                    placeholder="Startadress (t.ex. Gullmarsplan eller Globen)"
                    disabled={!apiKey || Boolean(placeError)}
                    className="min-h-[44px] w-full rounded-sm border border-[#D4AF37]/30 bg-[#090807] px-3.5 py-2.5 text-sm text-[#F5EFE6] placeholder:text-[#8E8372] focus:border-[#D4AF37] focus:outline-none disabled:opacity-50"
                  />

                  <div className="flex flex-wrap gap-2">
                    <button
                      type="submit"
                      disabled={!apiKey || Boolean(placeError) || routeLoading || placeLoading}
                      className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-2 rounded-sm border border-[#D4AF37]/50 bg-[#1B160F] px-4 py-2 text-xs sm:text-sm font-medium text-[#EBD282] transition-colors hover:border-[#D4AF37] hover:bg-[#241D13] disabled:opacity-50"
                    >
                      {routeLoading ? (
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      ) : (
                        <Navigation className="h-4 w-4 shrink-0" aria-hidden="true" />
                      )}
                      <span>Visa rutt på kartan</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleUseMyLocation}
                      disabled={!apiKey || Boolean(placeError) || geoLoading || routeLoading || placeLoading}
                      className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-sm border border-[#D4AF37]/30 bg-[#090807] px-3.5 py-2 text-xs font-medium text-[#D7CEBE] transition-colors hover:border-[#D4AF37] hover:text-[#EBD282] disabled:opacity-50"
                    >
                      {geoLoading ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                      ) : (
                        <MapPin className="h-3.5 w-3.5 shrink-0 text-[#D4AF37]" aria-hidden="true" />
                      )}
                      <span>Min plats</span>
                    </button>
                  </div>
                </form>

                {routeSummary && (
                  <div className="mt-3 flex items-center justify-between gap-3 rounded-sm border border-[#D4AF37]/35 bg-[#19150E] px-3.5 py-2.5 text-xs sm:text-sm">
                    <div className="text-[#F5EFE6]">
                      <span className="font-semibold text-[#EBD282] tabular-nums">
                        {routeSummary.durationText}
                      </span>
                      {routeSummary.distanceText && (
                        <span className="text-[#B7AC9A] tabular-nums">
                          {' '}
                          · {routeSummary.distanceText}
                        </span>
                      )}
                      {routeRequest?.originLabel && (
                        <p className="mt-0.5 text-xs text-[#9E8E76]">
                          Från {routeRequest.originLabel} till {RESTAURANT_INFO.name}
                        </p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={handleClearRoute}
                      aria-label="Rensa rutt"
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border border-[#D4AF37]/30 text-[#B7AC9A] hover:border-[#D4AF37] hover:text-[#EBD282]"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                )}

                {routeError && (
                  <p className="mt-2.5 text-xs leading-relaxed text-[#EBD282]" role="status">
                    {routeError}
                  </p>
                )}
              </div>
            </div>

            {/* External Turn-by-Turn Navigation CTA */}
            <div className="mt-6 border-t border-[#D4AF37]/20 pt-5">
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2.5 rounded-sm border border-[#EBD282]/60 bg-gradient-to-b from-[#E1C158] to-[#B78E23] px-5 py-3 text-sm font-semibold text-[#090807] whitespace-nowrap transition-transform duration-150 hover:-translate-y-0.5 hover:from-[#EED376] hover:to-[#C89E2B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EBD282]"
              >
                <span>Öppna vägbeskrivning i Google Maps</span>
                <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Panel: Interactive Google Map (explicit height so it never collapses) */}
          <div className="lg:col-span-7 flex">
            <div className="relative h-[380px] w-full overflow-hidden rounded-sm border border-[#D4AF37]/30 bg-[#120F0B] sm:h-[440px] lg:h-full lg:min-h-[560px]">
              {apiKey ? (
                <APIProvider
                  apiKey={apiKey}
                  language="sv"
                  region="SE"
                  libraries={['places', 'marker', 'routes']}
                >
                  <RestaurantMapCanvas
                    resolvedPlace={resolvedPlace}
                    placeLoading={placeLoading}
                    placeError={placeError}
                    routeRequest={routeRequest}
                    onPlaceResolved={setResolvedPlace}
                    onPlaceLoadingChange={setPlaceLoading}
                    onPlaceError={setPlaceError}
                    onRouteResolved={setRouteSummary}
                    onRouteError={setRouteError}
                    onRouteLoadingChange={setRouteLoading}
                    directionsUrl={directionsUrl}
                  />
                </APIProvider>
              ) : (
                <div className="flex h-full flex-col items-center justify-center p-8 text-center">
                  <MapPin className="h-9 w-9 text-[#D4AF37]" aria-hidden="true" />
                  <p className="mt-4 font-display text-2xl font-semibold text-[#F5EFE6]">
                    {RESTAURANT_INFO.name}
                  </p>
                  <p className="mt-1 text-sm text-[#D7CEBE]">{RESTAURANT_INFO.fullAddress}</p>
                  <p className="mt-2 text-xs text-[#9E8E76]">
                    Google Maps API-nyckel krävs för att visa interaktiv karta här.
                  </p>
                  <a
                    href={directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-sm border border-[#EBD282]/60 bg-gradient-to-b from-[#E1C158] to-[#B78E23] px-5 py-2.5 text-sm font-semibold text-[#090807]"
                  >
                    <span>Öppna vägbeskrivning i Google Maps</span>
                    <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
