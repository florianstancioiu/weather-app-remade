import LogoSvg from "../../images/logo-simple.svg?react";
import UnitsSvg from "../../images/icon-units.svg?react";
import Dropdown from "../Dropdown/Dropdown";

const DropdownTitle = () => {
  return (
    <div className="flex items-center gap-x-2">
      <UnitsSvg />
      <span>Units</span>
    </div>
  );
};

const Header = () => {
  return (
    <header className="p-4 mb-12 md:max-w-180 md:mx-auto">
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
      <h1 className="text-[52px] text-center font-bold font-bricolage-grotesque md:max-w-120 md:mx-auto md:leading-[120%]">
        How’s the sky looking today?
      </h1>
    </header>
  );
};

export default Header;
