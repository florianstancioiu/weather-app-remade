import DropdownSvg from "../../images/icon-dropdown.svg?react";

export type UnitsDropdownProps = {
  title: string | React.ReactNode;
};

const UnitsDropdown = ({ title }: UnitsDropdownProps) => {
  return (
    <div>
      <button className="bg-neutral-700 rounded-md px-2.5 py-2 flex gap-x-2 items-center cursor-pointer">
        {title}
        <DropdownSvg />
      </button>
      <div className="hidden">
        <span>Stuff</span>
      </div>
    </div>
  );
};

export default UnitsDropdown;
