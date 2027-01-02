import { useId, useState } from "react";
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
  const { isPending, error, data, isEnabled } = searchQuery;
  const [showDropdown, setShowDropdown] = useState(false);

  const drodownValues = data?.results
    ? data?.results.map((item) => ({
        ...item,
        label: `${item.name}, ${item.country}`,
        value: item.id.toString(),
      }))
    : [];

  return (
    <div className="lg:max-w-164 lg:mx-auto">
      <div className="md:flex md:items-center md:gap-x-4 md:mb-0">
        <div className="relative bg-neutral-800 rounded-2xl mb-3 md:w-full md:mb-0">
          <input
            type="text"
            name="search"
            popoverTarget={searchDropdownId}
            placeholder="Search for a place..."
            className="h-14 rounded-2xl w-full pl-15"
            value={searchKeyword}
            onFocus={() => setShowDropdown(true)}
            onChange={(e) => setSearchKeyword(e.target.value)}
          />
          <MagnifierGlassSvg className="absolute top-4.5 left-6 text-neutral-200" />
          {showDropdown &&
            ((isPending && isEnabled) || (!isPending && !error)) && (
              <ul
                id={searchDropdownId}
                popover="auto"
                className="absolute left-0 top-full w-full md:w-140 lg:w-132 mt-3 bg-neutral-800 rounded-md list-none p-2 flex flex-col gap-y-1 border border-neutral-600"
              >
                {isPending && isEnabled && (
                  <li>
                    <button
                      type="button"
                      className="text-neutral-0 cursor-pointer text-left w-full rounded-lg py-2 px-2.5"
                    >
                      Search in progress...
                    </button>
                  </li>
                )}
                {!isPending &&
                  !error &&
                  drodownValues.map((value) => {
                    return (
                      <li key={value.value}>
                        <button
                          onClick={() => {
                            onPlaceSelect?.(value);
                            setShowDropdown(false);
                          }}
                          type="button"
                          className="text-neutral-0 hover:bg-neutral-700 cursor-pointer text-left w-full rounded-lg py-2 px-2.5"
                        >
                          {value.label}
                        </button>
                      </li>
                    );
                  })}
              </ul>
            )}
        </div>
        <Button title="Search" />
      </div>
    </div>
  );
};

export default Search;
