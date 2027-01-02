import { useState } from "react";
import Header from "./components/Header/Header";
import Today from "./components/Today/Today";
import TodaysDetail from "./components/TodaysDetail/TodaysDetail";
import DailyItem from "./components/DailyItem/DailyItem";
import Dropdown, { type DropdownValue } from "./components/Dropdown/Dropdown";
import HourlyItem from "./components/HourlyItem/HourlyItem";
import { formatDate } from "./utils/date";
import { useWeatherContext } from "./hooks/useWeatherContext";

const hourlyForecastDropdownValues: DropdownValue[] = [
  { label: "Monday", value: "monday" },
  { label: "Tuesday", value: "tuesday" },
  { label: "Wednesday", value: "wednesday" },
  { label: "Thursday", value: "thursday" },
  { label: "Friday", value: "friday" },
  { label: "Saturday", value: "saturday" },
  { label: "Sunday", value: "sunday" },
];

const App = () => {
  const { weatherQuery, place } = useWeatherContext();
  const { isPending, error, data } = weatherQuery;
  const { current } = data ?? {};
  const [hourlyDropdownValue, setHourlyDropdownValue] = useState<
    DropdownValue["value"]
  >(hourlyForecastDropdownValues[0].value);

  const onHourlyForecastDropdownChange = (selectedValue: DropdownValue) => {
    setHourlyDropdownValue(selectedValue.value);
  };

  return (
    <>
      <Header />
      <div className="lg:flex lg:gap-x-8 lg:items-start lg:max-w-304 lg:mx-auto lg:justify-between lg:mb-20">
        <main className="px-4 md:max-w-180 md:mx-auto lg:max-w-full lg:mx-0 lg:px-0 lg:w-200">
          {!isPending && !error && (
            <>
              <Today
                location={
                  `${place?.name}, ${place?.country}` || "Berlin, Germany"
                }
                day={formatDate(current?.time ?? new Date())}
                weatherType="sunny"
                temperature={Math.round(current?.temperature_2m || 20)}
              />

              <ul className="grid grid-cols-2 gap-4 list-none mb-8 md:max-w-180 md:mx-auto md:grid-cols-4 md:gap-x-5 lg:max-w-full">
                <TodaysDetail
                  title="Feels Like"
                  value={Math.round(current?.apparent_temperature || 18)}
                  valueSuffix="°"
                />
                <TodaysDetail
                  title="Humidity"
                  value={current?.relative_humidity_2m || 46}
                  valueSuffix="%"
                />
                <TodaysDetail
                  title="Wind"
                  value={current?.wind_speed_10m || 14}
                  valueSuffix=" km/h"
                />
                <TodaysDetail
                  title="Precipitation"
                  value={current?.precipitation || 0}
                  valueSuffix=" mm"
                />
              </ul>
            </>
          )}

          <div className="mb-8">
            <p className="mb-5 font-semibold text-[20px]">Daily forecast</p>
            <ul className="grid grid-cols-3 gap-4 list-none mb-8 md:grid-cols-7">
              <DailyItem
                day="Monday"
                weather="Sunny"
                maximumTemperature={20}
                minimumTemperature={14}
              />
              <DailyItem
                day="Tuesday"
                weather="Sunny"
                maximumTemperature={20}
                minimumTemperature={14}
              />
              <DailyItem
                day="Wednesday"
                weather="Sunny"
                maximumTemperature={20}
                minimumTemperature={14}
              />
              <DailyItem
                day="Thursday"
                weather="Sunny"
                maximumTemperature={20}
                minimumTemperature={14}
              />
              <DailyItem
                day="Friday"
                weather="Sunny"
                maximumTemperature={20}
                minimumTemperature={14}
              />
              <DailyItem
                day="Saturday"
                weather="Sunny"
                maximumTemperature={20}
                minimumTemperature={14}
              />
              <DailyItem
                day="Sunday"
                weather="Sunny"
                maximumTemperature={20}
                minimumTemperature={14}
              />
            </ul>
          </div>
        </main>

        <aside className="py-5 px-4 bg-neutral-800 rounded-3xl md:max-w-180 md:mx-auto md:py-6 mb-20 lg:mb-0 lg:mx-0 lg:w-96">
          <div className="flex justify-between items-center mb-4">
            <p className="font-semibold text-[20px]">Hourly Forecast</p>
            <Dropdown
              title={
                <p>
                  {hourlyForecastDropdownValues.find(
                    (v) => v.value === hourlyDropdownValue,
                  )?.label || "Select a day"}
                </p>
              }
              selectedValue={hourlyDropdownValue}
              values={hourlyForecastDropdownValues}
              onChange={onHourlyForecastDropdownChange}
            />
          </div>
          <ul className="list-none max-h-171 overflow-y-scroll scrollbar-thin scrollbar-track-neutral-800 scrollbar-thumb-neutral-700 lg:max-h-148">
            {[...Array(24).keys()].map((item) => (
              <HourlyItem
                key={item}
                weatherType=""
                hour={`${item} PM`}
                temperature={20}
              />
            ))}
          </ul>
        </aside>
      </div>
    </>
  );
};

export default App;
