import DropdownSvg from "../../images/icon-dropdown.svg?react";

export type DropdownProps = {
  title: string | React.ReactNode;
  children: React.ReactNode;
};

const Dropdown = ({ title, children }: DropdownProps) => {
  return (
    <div className="bg-neutral-800 rounded-md p-2.5">
      <button className="flex gap-x-2 items-center cursor-pointer">
        {title}
        <DropdownSvg />
      </button>
      <div className="hidden">{children}</div>
    </div>
  );
};

export default Dropdown;
