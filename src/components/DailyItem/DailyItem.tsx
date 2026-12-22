import SunnySvg from "../../images/icon-sunny.webp";

export type DailyItemProps = {
  day:
    | "Monday"
    | "Tuesday"
    | "Wednesday"
    | "Thursday"
    | "Friday"
    | "Saturday"
    | "Sunday";
  weather: string;
  maximumTemperature: number;
  minimumTemperature: number;
  isMetric?: boolean;
};

const DailyItem = ({
  day,
  weather,
  maximumTemperature,
  minimumTemperature,
  isMetric = true,
}: DailyItemProps) => {
  return (
    <li className="p-2.5 bg-neutral-800 border-neutral-600 border rounded-xl">
      <p className="text-center md:mb-4">{day.substring(0, 3)}</p>
      <img src={SunnySvg} alt="" className="mx-auto size-15 md:mb-4" />
      <div className="flex justify-between items-center">
        <p className="text-base">{maximumTemperature}°</p>
        <p className="text-base">{minimumTemperature}°</p>
      </div>
    </li>
  );
};

export default DailyItem;
