import { useEffect, useRef, useState } from "react";
import mapboxgl from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface MapViewProps {
  listings: any[];
  onMarkerClick?: (listing: any) => void;
}

export const MapView = ({ listings, onMarkerClick }: MapViewProps) => {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);
  const [mapboxToken, setMapboxToken] = useState("");
  const [tokenSet, setTokenSet] = useState(false);

  useEffect(() => {
    if (!mapContainer.current || !tokenSet || !mapboxToken) return;

    mapboxgl.accessToken = mapboxToken;

    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: "mapbox://styles/mapbox/streets-v12",
      center: [77.2090, 28.6139], // Delhi coordinates
      zoom: 11,
    });

    map.current.addControl(new mapboxgl.NavigationControl(), "top-right");

    // Add markers for listings with coordinates
    listings.forEach((listing) => {
      if (listing.latitude && listing.longitude) {
        const marker = new mapboxgl.Marker({ color: "#10b981" })
          .setLngLat([parseFloat(listing.longitude), parseFloat(listing.latitude)])
          .setPopup(
            new mapboxgl.Popup({ offset: 25 }).setHTML(
              `<div class="p-2">
                <h3 class="font-semibold">${listing.title}</h3>
                <p class="text-sm">${listing.category}</p>
                <p class="font-semibold text-primary">₹${listing.price}</p>
              </div>`
            )
          )
          .addTo(map.current!);

        marker.getElement().addEventListener("click", () => {
          if (onMarkerClick) onMarkerClick(listing);
        });
      }
    });

    return () => {
      map.current?.remove();
    };
  }, [listings, tokenSet, mapboxToken, onMarkerClick]);

  if (!tokenSet) {
    return (
      <div className="h-[400px] bg-muted rounded-lg flex items-center justify-center p-8">
        <div className="max-w-md w-full space-y-4">
          <div>
            <h3 className="text-lg font-semibold mb-2">Setup Mapbox</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Enter your Mapbox public token to display the interactive map. Get your token from{" "}
              <a
                href="https://account.mapbox.com/access-tokens/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                Mapbox Dashboard
              </a>
            </p>
          </div>
          <div className="space-y-2">
            <Label htmlFor="mapbox-token">Mapbox Public Token</Label>
            <Input
              id="mapbox-token"
              type="text"
              placeholder="pk.eyJ1..."
              value={mapboxToken}
              onChange={(e) => setMapboxToken(e.target.value)}
            />
          </div>
          <button
            onClick={() => setTokenSet(true)}
            className="w-full bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2 rounded-md"
            disabled={!mapboxToken}
          >
            Load Map
          </button>
        </div>
      </div>
    );
  }

  return <div ref={mapContainer} className="h-[400px] rounded-lg" />;
};
