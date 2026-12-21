import SunnyImg from "../../images/icon-sunny.webp";

export type TodayProps = {
  location: string;
  day: string;
  temperature: number;
  weatherType: string;
  isMetric?: boolean;
};

const Today = ({
  location,
  day,
  temperature,
  weatherType,
  isMetric = true,
}: TodayProps) => {
  return (
    <div className="bg-linear-to-br from-blue-500 to-blue-700 min-h-71.5 rounded-3xl mb-4 pt-12 px-6">
      <p className="text-3xl text-center mb-3 font-bold">{location}</p>
      <p className="text-lg text-center mb-7 font-medium">{day}</p>
      <div className="flex items-center justify-between mb-16">
        <img src={SunnyImg} alt="" className="size-30" />
        <p className="text-8xl italic font-semibold">{temperature}°</p>
      </div>
    </div>
  );
};

export default Today;
