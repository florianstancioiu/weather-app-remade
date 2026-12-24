import { useId } from "react";
import DropdownSvg from "../../images/icon-dropdown.svg?react";

export type DropdownValue = {
  label: string;
  value: string;
  isSelected?: boolean;
};

export type DropdownProps = {
  title: string | React.ReactNode;
  values: DropdownValue[];
  onChange?: (value: DropdownValue) => void;
};

const Dropdown = ({ title, values, onChange }: DropdownProps) => {
  const dropdownId = useId();
  const onDropdownItemClick = (value: DropdownValue) => {
    onChange?.(value);
  };

  return (
    <div>
      <button
        popoverTarget={dropdownId}
        popoverTargetAction="toggle"
        className="dropdown-trigger bg-neutral-700 rounded-md px-2.5 py-2 flex gap-x-2 items-center cursor-pointer"
      >
        {title}
        <DropdownSvg />
      </button>
      <ul
        id={dropdownId}
        popover="auto"
        className="dropdown-menu bg-neutral-800 rounded-md list-none p-2 [&:popover-open]:flex [&:popover-open]:flex-col w-54 gap-y-1 border border-neutral-600"
      >
        {values.map((value) => {
          const selectedClass = value.isSelected ? "bg-neutral-700" : "";

          return (
            <li key={value.value}>
              <button
                popoverTarget={dropdownId}
                popoverTargetAction="hide"
                onClick={() => onChange?.(value)}
                className={`text-neutral-0 hover:bg-neutral-700 cursor-pointer text-left w-full rounded-lg py-2 px-2.5 ${selectedClass}`}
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

export default Dropdown;
