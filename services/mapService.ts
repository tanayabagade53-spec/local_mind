import { PlaceRecommendation } from "../types";

declare global {
  interface Window {
    google: any;
    initMap?: () => void;
    gm_authFailure?: () => void;
  }
}

let isLoaded = false;
let authFailed = false;
let loadPromise: Promise<void> | null = null;

export const loadGoogleMapsApi = (): Promise<void> => {
  if (isLoaded) return Promise.resolve();
  if (loadPromise) return loadPromise;

  loadPromise = new Promise((resolve) => {
    const rawKey = typeof process !== 'undefined' ? process.env.API_KEY : '';
    const apiKey = rawKey ? rawKey.replace(/['"]/g, '').trim() : '';

    // If key is missing or explicitly invalid
    if (!apiKey || apiKey === 'undefined' || apiKey === '') {
      console.warn("Google Maps API key is missing. Map features will be disabled.");
      authFailed = true;
      resolve();
      return;
    }

    // Failsafe: if the script doesn't load or auth fails within 4 seconds, resolve anyway
    const forceResolve = setTimeout(() => {
      console.warn("Maps API load timed out. Proceeding in fallback mode.");
      authFailed = true;
      resolve();
    }, 4000);

    window.gm_authFailure = () => {
      console.error("Google Maps Authentication Failed (InvalidKeyMapError).");
      authFailed = true;
      clearTimeout(forceResolve);
      resolve();
    };

    if (window.google && window.google.maps) {
      isLoaded = true;
      clearTimeout(forceResolve);
      resolve();
      return;
    }

    const script = document.createElement("script");
    script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&libraries=places`;
    script.async = true;
    script.defer = true;
    script.onload = () => {
      isLoaded = true;
      clearTimeout(forceResolve);
      // We don't resolve immediately on load because gm_authFailure might trigger shortly after
      setTimeout(resolve, 500);
    };
    script.onerror = () => {
      console.error("Maps script failed to load.");
      authFailed = true;
      clearTimeout(forceResolve);
      resolve();
    };
    document.head.appendChild(script);
  });

  return loadPromise;
};

export const fetchPlaceDetails = async (
  recommendation: PlaceRecommendation, 
  cityContext: string
): Promise<Partial<PlaceRecommendation>> => {
  try {
    await loadGoogleMapsApi();

    if (authFailed || !window.google?.maps?.places) {
      return {};
    }

    return new Promise((resolve) => {
      const timeout = setTimeout(() => {
        resolve({});
      }, 3000);

      const mapDiv = document.createElement('div');
      // PlacesService requires a Map or a DOM element
      const service = new window.google.maps.places.PlacesService(mapDiv);
      
      const request = {
        query: `${recommendation.name} in ${cityContext}`,
        fields: ['place_id', 'geometry', 'photos', 'rating', 'user_ratings_total', 'formatted_address']
      };

      service.findPlaceFromQuery(request, (results: any[], status: any) => {
        clearTimeout(timeout);
        if (status === window.google.maps.places.PlacesServiceStatus.OK && results?.[0]) {
          const place = results[0];
          let photoUrl = undefined;
          
          if (place.photos && place.photos.length > 0) {
            try {
              photoUrl = place.photos[0].getUrl({ maxWidth: 800 });
            } catch (e) {}
          }

          resolve({
            googlePlaceId: place.place_id,
            coordinates: {
              lat: place.geometry.location.lat(),
              lng: place.geometry.location.lng()
            },
            rating: place.rating,
            userRatingsTotal: place.user_ratings_total,
            address: place.formatted_address,
            photoUrl
          });
        } else {
          resolve({}); 
        }
      });
    });
  } catch (error) {
    console.warn("Error during hydration:", error);
    return {};
  }
};
