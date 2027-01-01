export type PlaceResult = {
  id: number;
  name: string;
  country_code: string;
  latitude: number;
  longitude: number;
};

export type PlacesResponse = {
  results: PlaceResult[];
};
