import { useId } from "react";
import { type PlaceResult } from "../../types/PlacesResponse";
import Button from "../Button/Button";
import MagnifierGlassSvg from "../../images/icon-search.svg?react";
import { useWeatherContext } from "../../hooks/useWeatherContext";

export type SearchProps = {
  onPlaceSelect?: (place: PlaceResult) => void;
};

const Search = ({ onPlaceSelect }: SearchProps) => {
  const searchDropdownId = useId();
  const { searchKeyword, setSearchKeyword, searchQuery } = useWeatherContext();
  const { isPending, error, data } = searchQuery;

  const drodownValues = data?.results
    ? data?.results.map((item) => ({
        ...item,
        label: `${item.name}, ${item.country_code}`,
        value: item.id.toString(),
      }))
    : [];

  return (
    <div className="units-dropdown lg:max-w-164 lg:mx-auto">
      <div className="md:flex md:items-center md:gap-x-4 md:mb-0">
        <div className="relative bg-neutral-800 rounded-2xl mb-3 md:w-full md:mb-0">
          <input
            type="text"
            name="search"
            placeholder="Search for a place..."
            className="dropdown-trigger h-14 rounded-2xl w-full pl-15"
            value={searchKeyword}
            popoverTarget={searchDropdownId}
            onChange={(e) => {
              setSearchKeyword(e.target.value);
            }}
          />
          <MagnifierGlassSvg className="absolute top-4.5 left-6 text-neutral-200" />
        </div>
        <Button title="Search" />
      </div>
      <ul
        id={searchDropdownId}
        popover="auto"
        className="dropdown-menu w-full md:w-140 lg:w-132 mt-3 bg-neutral-800 rounded-md list-none p-2 flex flex-col gap-y-1 border border-neutral-600"
      >
        {drodownValues.map((value) => {
          return (
            <li key={value.value}>
              <button
                popoverTarget={searchDropdownId}
                popoverTargetAction="hide"
                onClick={() => onPlaceSelect?.(value)}
                type="button"
                className="text-neutral-0 hover:bg-neutral-700 cursor-pointer text-left w-full rounded-lg py-2 px-2.5"
              >
                {value.label}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default Search;
