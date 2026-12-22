import LogoSvg from "../../images/logo-simple.svg?react";
import UnitsSvg from "../../images/icon-units.svg?react";
import Dropdown from "../Dropdown/Dropdown";
import Search from "../Search/Search";

const DropdownTitle = () => {
  return (
    <div className="flex items-center gap-x-2">
      <UnitsSvg />
      <span className="text-base">Units</span>
    </div>
  );
};

const Header = () => {
  return (
    <header className="p-4 pb-0 mb-8 md:max-w-180 md:mx-auto lg:max-w-304 lg:px-0">
      <div className="flex justify-between items-center mb-12">
        <div className="flex gap-x-4 cursor-pointer items-center">
          <LogoSvg className="h-7 md:h-10" />
          <p className="font-bold font-bricolage-grotesque md:text-[22px]">
            Weather Now
          </p>
        </div>
        <Dropdown title={<DropdownTitle />}>
          <span>Stuff</span>
        </Dropdown>
      </div>
      <h1 className="text-[52px] text-center font-bold font-bricolage-grotesque mb-12 md:max-w-120 md:mx-auto md:leading-[120%] lg:max-w-full lg:mb-16">
        How’s the sky looking today?
      </h1>
      <Search />
    </header>
  );
};

export default Header;
