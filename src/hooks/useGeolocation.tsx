/*
 * Use Geolocation encapsula reglas de negocio reutilizables dentro de un hook para que los componentes se mantengan limpios.
 * Use Geolocation abstrae la interacción con APIs o side-effects para que las vistas sólo piensen en renderizar.
 */
import { useEffect, useState } from "react";
import { useGeolocation as useGeoLocation } from "@uidotdev/usehooks";

// Hook use Geolocation: ofrece una API declarativa para consumir la funcionalidad encapsulada.
interface LocationData {
  city: string;
  loading: boolean;
  error: string | null;
}

// Hook useGeolocation: expone una API reutilizable para encapsular lógica fuera del JSX.
const DEFAULT_LOCATION_LABEL = "Ubicación";
const IP_LOCATION_ENDPOINT = "https://ipapi.co/json/";

export const useGeolocation = (): LocationData => {
  const [city, setCity] = useState<string>(DEFAULT_LOCATION_LABEL);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const geolocation = useGeoLocation();

  useEffect(() => {
    const fetchLocationName = async (latitude: number, longitude: number) => {
      try {
        const response = await fetch(
          `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&accept-language=es`,
        );
        const data = await response.json();

        const locationName =
          data.address?.city ||
          data.address?.town ||
          data.address?.county ||
          data.address?.state ||
          DEFAULT_LOCATION_LABEL;

        setCity(locationName);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching location name:", err);
        setError("No se pudo obtener la ubicación");
        setCity(DEFAULT_LOCATION_LABEL);
        setLoading(false);
      }
    };

    const fetchLocationByIP = async () => {
      try {
        const response = await fetch(IP_LOCATION_ENDPOINT, {
          headers: {
            Accept: "application/json",
          },
        });
        const data = await response.json();
        const locationName = data.city || data.region || data.country_name || DEFAULT_LOCATION_LABEL;

        setCity(locationName);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching IP based location:", err);
        setError("Ubicación no disponible");
        setCity(DEFAULT_LOCATION_LABEL);
        setLoading(false);
      }
    };

    if (geolocation.latitude && geolocation.longitude && !geolocation.loading) {
      fetchLocationName(geolocation.latitude, geolocation.longitude);
    } else if (!geolocation.loading) {
      if (geolocation.error) {
        setError("Ubicación no disponible");
      }
      fetchLocationByIP();
    }
  }, [geolocation]);

  return { city, loading, error };
};
