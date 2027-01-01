import {
  type PlacesResponse,
  type PlaceResult,
} from "../../types/PlacesResponse";
import { type WeatherResponse } from "../../types/WeatherResponse";
import { useQuery, type UseQueryResult } from "@tanstack/react-query";
import { useDebounce } from "@uidotdev/usehooks";
import { createContext, useState, type ReactNode } from "react";

export type WeatherState = {
  searchKeyword: string;
  setSearchKeyword: (keyword: string) => void;
  searchQuery: UseQueryResult<PlacesResponse, Error>;
  weatherQuery: UseQueryResult<WeatherResponse, Error>;
  place: PlaceResult | null;
  setPlace: (place: PlaceResult | null) => void;
};

export const WeatherContext = createContext<WeatherState | null>(null);

export type WeatherContextProps = {
  children: ReactNode;
};

export const WeatherContextProvider = ({ children }: WeatherContextProps) => {
  const [searchKeyword, setSearchKeyword] = useState("");
  const debouncedSearchKeyword = useDebounce(searchKeyword, 500);
  const [place, setPlace] = useState<PlaceResult | null>(null);

  const searchQuery = useQuery<PlacesResponse>({
    queryKey: ["searchForAPlace", debouncedSearchKeyword],
    queryFn: async () => {
      const response = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${debouncedSearchKeyword}&count=5&language=en&format=json`,
      );

      if (!response.ok) {
        throw new Error(
          "Failed to fetch search results for the given keyword.",
        );
      }

      return await response.json();
    },
    enabled: !!debouncedSearchKeyword.trim(),
  });

  const weatherQuery = useQuery<WeatherResponse>({
    queryKey: ["retrieveWeather", place?.latitude, place?.longitude],
    queryFn: async () => {
      const response = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${place?.latitude}&longitude=${place?.longitude}&daily=temperature_2m_min,temperature_2m_max,weather_code&hourly=temperature_2m,weather_code&current=temperature_2m,wind_speed_10m,precipitation,relative_humidity_2m,apparent_temperature`,
      );

      if (!response.ok) {
        throw new Error("Failed to fetch weather data for the given place.");
      }

      return await response.json();
    },
    enabled: place !== null,
  });

  return (
    <WeatherContext.Provider
      value={{
        searchQuery,
        weatherQuery,
        searchKeyword,
        setSearchKeyword,
        place,
        setPlace,
      }}
    >
      {children}
    </WeatherContext.Provider>
  );
};
