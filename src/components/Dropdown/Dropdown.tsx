import { useId } from "react";
import DropdownSvg from "../../images/icon-dropdown.svg?react";

export type DropdownValue = {
  label: string;
  value: string;
};

export type DropdownProps = {
  title: React.ReactNode;
  values: DropdownValue[];
  selectedValue: DropdownValue["value"] | undefined;
  onChange: (value: DropdownValue) => void;
};

const Dropdown = ({
  title,
  values,
  selectedValue,
  onChange,
}: DropdownProps) => {
  const dropdownId = useId();

  return (
    <div>
      <button
        popoverTarget={dropdownId}
        popoverTargetAction="toggle"
        type="button"
        className="dropdown-trigger bg-neutral-700 rounded-md px-2.5 py-2 flex gap-x-2 items-center cursor-pointer"
      >
        {title}
        <DropdownSvg />
      </button>
      <ul
        id={dropdownId}
        popover="auto"
        className="dropdown-menu mt-3 bg-neutral-800 rounded-md list-none p-2 [&:popover-open]:flex [&:popover-open]:flex-col w-54 gap-y-1 border border-neutral-600"
      >
        {values.map((value) => {
          const selectedClass =
            value.value === selectedValue ? "bg-neutral-700" : "";

          return (
            <li key={value.value}>
              <button
                popoverTarget={dropdownId}
                popoverTargetAction="hide"
                onClick={() => onChange?.(value)}
                type="button"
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
