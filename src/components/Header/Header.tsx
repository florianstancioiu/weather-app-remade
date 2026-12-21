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
    <header className="p-4 mb-12">
      <div className="flex justify-between items-center mb-12">
        <div className="flex gap-x-4 cursor-pointer">
          <LogoSvg className="h-7" />
          <p className="font-bold font-bricolage-grotesque">Weather Now</p>
        </div>
        <Dropdown title={<DropdownTitle />}>
          <span>Stuff</span>
        </Dropdown>
      </div>
      <h1 className="text-[52px] text-center font-bold font-bricolage-grotesque">
        How’s the sky looking today?
      </h1>
    </header>
  );
};

export default Header;
