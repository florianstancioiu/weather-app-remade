import SunnyImg from "../../images/icon-sunny.webp";

export type HourlyItemProps = {
  weatherType: string;
  hour: string;
  temperature: number;
  isMetric?: boolean;
};

const HourlyItem = ({
  weatherType,
  hour,
  temperature,
  isMetric = true,
}: HourlyItemProps) => {
  return (
    <li className="flex justify-between items-center bg-neutral-700 h-15 border-neutral-600 border mb-4 rounded-lg px-4">
      <div className="flex items-center gap-x-2">
        <img src={SunnyImg} alt="" className="size-10" />
        <p>{hour}</p>
      </div>
      <p>{temperature}°</p>
    </li>
  );
};

export default HourlyItem;
