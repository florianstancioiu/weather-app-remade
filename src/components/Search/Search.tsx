import Button from "../Button/Button";
import MagnifierGlassSvg from "../../images/icon-search.svg?react";
import { useWeatherContext } from "../../hooks/useWeatherContext";

const Search = () => {
  const { searchKeyword, setSearchKeyword } = useWeatherContext();

  return (
    <div className="md:flex md:items-center md:gap-x-4 md:mb-0 lg:max-w-164 lg:mx-auto">
      <div className="relative bg-neutral-800 rounded-2xl mb-3 md:w-full md:mb-0">
        <input
          type="text"
          name="search"
          placeholder="Search for a place..."
          className="h-14 rounded-2xl w-full pl-15"
          value={searchKeyword}
          onChange={(e) => setSearchKeyword(e.target.value)}
        />
        <MagnifierGlassSvg className="absolute top-4.5 left-6 text-neutral-200" />
      </div>
      <Button title="Search" />
    </div>
  );
};

export default Search;
