export type PlaceResult = {
  id: number;
  name: string;
  country_code: string;
  latitude: number;
  longitude: number;
  country: string;
};

export type PlacesResponse = {
  results: PlaceResult[];
};
