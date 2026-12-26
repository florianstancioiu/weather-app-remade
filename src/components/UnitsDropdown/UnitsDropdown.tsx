import { useId } from "react";
import UnitsSvg from "../../images/icon-units.svg?react";
import CheckmarkSvg from "../../images/icon-checkmark.svg?react";
import DropdownSvg from "../../images/icon-dropdown.svg?react";

export type UnitsDropdownProps = {
  isMetric?: boolean;
  onChange: (isMetric: boolean) => void;
};

const weatherStats = [
  {
    title: "Temperature",
    metric: "Celsius (°C)",
    imperial: "Fahrenheit (°F)",
  },
  {
    title: "Wind Speed",
    metric: "m/s",
    imperial: "mph",
  },
  {
    title: "Precipitation",
    metric: "Millimiters (mm)",
    imperial: "Inches (in)",
  },
];

const UnitsDropdown = ({ isMetric = true, onChange }: UnitsDropdownProps) => {
  const dropdownId = useId();

  return (
    <div className="units-dropdown">
      <button
        popoverTarget={dropdownId}
        popoverTargetAction="toggle"
        type="button"
        className="dropdown-trigger bg-neutral-700 rounded-md px-2.5 py-2 flex gap-x-2 items-center cursor-pointer"
      >
        <div className="flex items-center gap-x-2">
          <UnitsSvg />
          <span className="text-base">Units</span>
        </div>
        <DropdownSvg />
      </button>
      <ul
        id={dropdownId}
        popover="auto"
        className="dropdown-menu mt-3 bg-neutral-800 rounded-md list-none p-2 [&:popover-open]:flex [&:popover-open]:flex-col w-54 gap-y-1 border border-neutral-600"
      >
        <li>
          <button
            popoverTarget={dropdownId}
            popoverTargetAction="hide"
            type="button"
            onClick={() => onChange(!isMetric)}
            className="text-neutral-50 text-base text-left mb-1 font-medium px-2.5 py-2 w-full hover:bg-neutral-700 cursor-pointer rounded-lg"
          >
            Switch to {isMetric ? "Imperial" : "Metric"}
          </button>
        </li>
        {weatherStats.map((stat) => {
          return (
            <li
              key={stat.title}
              className="w-full border-b border-neutral-600 last:border-b-0 mb-1 last:mb-0"
            >
              <p className="text-neutral-300 text-sm mb-1 font-medium pt-1.5 px-2">
                {stat.title}
              </p>
              <button
                popoverTarget={dropdownId}
                popoverTargetAction="hide"
                type="button"
                onClick={() => onChange(true)}
                className={`text-neutral-0 hover:bg-neutral-700 cursor-pointer text-left w-full rounded-lg py-2 px-2.5 text-base font-medium ${isMetric ? "bg-neutral-700" : ""}`}
              >
                {isMetric && (
                  <p className="flex items-center justify-between">
                    <span>{stat.metric}</span>
                    <CheckmarkSvg />
                  </p>
                )}
                {!isMetric && <span>{stat.metric}</span>}
              </button>
              <button
                popoverTarget={dropdownId}
                popoverTargetAction="hide"
                type="button"
                onClick={() => onChange(false)}
                className={`text-neutral-0 hover:bg-neutral-700 cursor-pointer text-left w-full rounded-lg py-2 px-2.5 text-base font-medium ${!isMetric ? "bg-neutral-700" : ""}`}
              >
                {isMetric && <span>{stat.imperial}</span>}
                {!isMetric && (
                  <p className="flex items-center justify-between">
                    <span>{stat.imperial}</span>
                    <CheckmarkSvg />
                  </p>
                )}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default UnitsDropdown;
