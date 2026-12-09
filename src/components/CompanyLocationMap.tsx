import React, {useCallback, useEffect, useState} from 'react';
import {
  AdvancedMarker,
  APIProvider,
  APILoadingStatus,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import {ExternalLink, MapPin} from 'lucide-react';
import {COMPANY_PROFILE} from '../data/company';

interface LatLngLiteral {
  lat: number;
  lng: number;
}

interface ResolvedPlace {
  position: LatLngLiteral;
  displayName: string;
  formattedAddress: string;
}

const MAPS_API_KEY = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '').trim();

const MapFallbackCard: React.FC<{statusNote: string}> = ({statusNote}) => (
  <div className="w-full h-[360px] rounded-md border border-[var(--border-subtle)] bg-[var(--surface-card-muted)] theme-pattern-surface p-6 flex flex-col items-center justify-center text-center space-y-4">
    <div className="w-12 h-12 rounded-md bg-[var(--surface-card)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--accent-text)]">
      <MapPin className="w-6 h-6" aria-hidden="true" />
    </div>
    <div className="max-w-md space-y-1.5">
      <p className="font-display font-semibold text-base text-[var(--text-primary)]">
        {COMPANY_PROFILE.name}
      </p>
      <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
        {COMPANY_PROFILE.officialAddress.full}
      </p>
      <p className="text-xs text-[var(--text-muted)] pt-1">{statusNote}</p>
    </div>
    <a
      href={COMPANY_PROFILE.googleMapsUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[var(--accent-primary)] hover:bg-[var(--accent-hover)] rounded-md transition-colors whitespace-nowrap shrink-0"
    >
      <span>Open in Google Maps</span>
      <ExternalLink className="w-4 h-4" aria-hidden="true" />
    </a>
  </div>
);

const CompanyMapInner: React.FC = () => {
  const apiStatus = useApiLoadingStatus();
  const placesLib = useMapsLibrary('places');
  const [resolvedPlace, setResolvedPlace] = useState<ResolvedPlace | null>(null);
  const [lookupState, setLookupState] = useState<'loading' | 'ready' | 'error'>('loading');
  const [infoOpen, setInfoOpen] = useState(true);
  const [markerRef, marker] = useAdvancedMarkerRef();

  const resolveLocation = useCallback(async () => {
    if (!placesLib) return;
    setLookupState('loading');

    const queries = [
      COMPANY_PROFILE.officialAddress.mapsSearchQuery,
      COMPANY_PROFILE.officialAddress.mapsFallbackQuery,
    ];

    for (const query of queries) {
      try {
        const response = await placesLib.Place.searchByText({
          textQuery: query,
          fields: ['displayName', 'formattedAddress', 'location'],
          maxResultCount: 1,
          region: 'IN',
        });

        const firstPlace = response.places?.[0];
        if (firstPlace?.location) {
          setResolvedPlace({
            position: {
              lat: firstPlace.location.lat(),
              lng: firstPlace.location.lng(),
            },
            displayName: COMPANY_PROFILE.name,
            formattedAddress:
              firstPlace.formattedAddress || COMPANY_PROFILE.officialAddress.full,
          });
          setLookupState('ready');
          return;
        }
      } catch (err) {
        const message = err instanceof Error ? err.message : String(err);
        if (
          message.includes('OVER_QUERY_LIMIT') ||
          message.includes('RESOURCE_EXHAUSTED') ||
          message.includes('429') ||
          message.includes('Quota')
        ) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
      }
    }

    setLookupState('error');
  }, [placesLib]);

  useEffect(() => {
    if (placesLib) {
      void resolveLocation();
    }
  }, [placesLib, resolveLocation]);

  if (apiStatus === APILoadingStatus.FAILED || apiStatus === APILoadingStatus.AUTH_FAILURE) {
    return (
      <MapFallbackCard statusNote="Interactive map could not load right now. Use the verified Google Maps link below for directions." />
    );
  }

  if (lookupState === 'loading') {
    return (
      <div
        className="w-full h-[360px] rounded-md border border-[var(--border-subtle)] bg-[var(--surface-card-muted)] flex items-center justify-center text-sm text-[var(--text-secondary)]"
        aria-live="polite"
      >
        Loading Gmaastar Instruments location on Google Maps…
      </div>
    );
  }

  if (lookupState === 'error' || !resolvedPlace) {
    return (
      <MapFallbackCard statusNote="Direct map pin preview is unavailable right now. Open the verified Google Maps link for turn-by-turn navigation." />
    );
  }

  return (
    <div className="w-full h-[360px] rounded-md overflow-hidden border border-[var(--border-subtle)]">
      <GoogleMap
        mapId="DEMO_MAP_ID"
        defaultZoom={15}
        defaultCenter={resolvedPlace.position}
        gestureHandling="cooperative"
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
        style={{width: '100%', height: '100%'}}
      >
        <AdvancedMarker
          ref={markerRef}
          position={resolvedPlace.position}
          title={COMPANY_PROFILE.name}
          onClick={() => setInfoOpen(true)}
        >
          <Pin background="#0066B3" borderColor="#0B172A" glyphColor="#FFFFFF" />
        </AdvancedMarker>

        {infoOpen && marker && (
          <InfoWindow
            anchor={marker}
            maxWidth={270}
            onCloseClick={() => setInfoOpen(false)}
          >
            <div className="p-1 space-y-1.5 text-left">
              <p className="font-display font-semibold text-sm text-[#0B172A]">
                {COMPANY_PROFILE.name}
              </p>
              <p className="text-xs text-slate-600 leading-relaxed">
                {COMPANY_PROFILE.officialAddress.full}
              </p>
              <a
                href={COMPANY_PROFILE.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#0066B3] hover:underline pt-0.5"
              >
                <span>Get Directions</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
            </div>
          </InfoWindow>
        )}
      </GoogleMap>
    </div>
  );
};

export const CompanyLocationMap: React.FC = () => {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-0.5">
          <h3 className="font-display font-semibold text-lg text-[var(--text-primary)]">
            Facility Location Map
          </h3>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
            R.K. Industrial Park, Rampara Beti Road, Near Hirasar Airport, Rajkot
          </p>
        </div>

        <a
          href={COMPANY_PROFILE.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[var(--accent-primary)] hover:bg-[var(--accent-hover)] rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]"
        >
          <span>Get Directions</span>
          <ExternalLink className="w-4 h-4" aria-hidden="true" />
        </a>
      </div>

      {MAPS_API_KEY ? (
        <APIProvider
          apiKey={MAPS_API_KEY}
          libraries={['places', 'marker']}
          language="en"
          region="IN"
        >
          <CompanyMapInner />
        </APIProvider>
      ) : (
        <MapFallbackCard statusNote="Google Maps API key is not present in the client environment. Use the official Google Maps link above." />
      )}
    </div>
  );
};
