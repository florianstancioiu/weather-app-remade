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
    <div className="bg-linear-to-br from-blue-500 to-blue-700 min-h-71.5 rounded-3xl mb-4 pt-12 px-6 md:max-w-180 md:mx-auto md:flex md:justify-between md:items-center md:pt-0 md:mb-5">
      <div className="text-center md:text-left">
        <p className="text-3xl mb-3 font-bold">{location}</p>
        <p className="text-lg mb-7 font-medium md:mb-0">{day}</p>
      </div>
      <div className="flex items-center justify-between mb-16 md:mb-0">
        <img src={SunnyImg} alt="" className="size-30" />
        <p className="text-8xl italic font-semibold">{temperature}°</p>
      </div>
    </div>
  );
};

export default Today;
