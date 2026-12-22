import Button from "../Button/Button";
import MagnifierGlassSvg from "../../images/icon-search.svg?react";

const Search = () => {
  return (
    <div className="mb-8 md:max-w-180 md:mx-auto md:flex md:items-center md:gap-x-4">
      <div className="relative bg-neutral-800 rounded-2xl mb-3 md:w-full md:mb-0">
        <input
          type="text"
          name="search"
          placeholder="Search for a place..."
          className="h-14 rounded-2xl w-full pl-15"
        />
        <MagnifierGlassSvg className="absolute top-4.5 left-6 text-neutral-200" />
      </div>
      <Button title="Search" />
    </div>
  );
};

export default Search;
