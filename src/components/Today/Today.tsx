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
    <div className="bg-linear-to-br from-blue-500 to-blue-700 min-h-71.5 rounded-3xl mb-4">
      <p>{location}</p>
      <p>{day}</p>
      <div>
        <p>{temperature}°</p>
      </div>
    </div>
  );
};

export default Today;
