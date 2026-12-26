import { useQuery } from "@tanstack/react-query";
import { createContext, useState, type ReactNode } from "react";

export type WeatherState = {
  searchKeyword: string;
  setSearchKeyword: (keyword: string) => void;
  searchQuery: ReturnType<typeof useQuery>;
};

export const WeatherContext = createContext<WeatherState | null>(null);

export type WeatherContextProps = {
  children: ReactNode;
};

export const WeatherContextProvider = ({ children }: WeatherContextProps) => {
  const [searchKeyword, setSearchKeyword] = useState("Bucharest");

  const searchQuery = useQuery({
    queryKey: ["searchForAPlace", searchKeyword],
    queryFn: async () => {
      const response = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${searchKeyword}&count=5&language=en&format=json`,
      );

      if (!response.ok) {
        throw new Error(
          "Failed to fetch search results for the given keyword.",
        );
      }

      return await response.json();
    },
  });

  return (
    <WeatherContext.Provider
      value={{ searchKeyword, setSearchKeyword, searchQuery }}
    >
      {children}
    </WeatherContext.Provider>
  );
};
