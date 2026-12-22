import Header from "./components/Header/Header";
import Search from "./components/Search/Search";
import Today from "./components/Today/Today";
import TodaysDetail from "./components/TodaysDetail/TodaysDetail";
import DailyItem from "./components/DailyItem/DailyItem";
import Dropdown from "./components/Dropdown/Dropdown";
import HourlyItem from "./components/HourlyItem/HourlyItem";

const App = () => {
  return (
    <>
      <Header />
      <div>
        <main className="px-4">
          <Search />
          <Today
            location="Berlin, Germany"
            day="Tuesday, Aug 5, 2025"
            weatherType="sunny"
            temperature={20}
          />

          <ul className="grid grid-cols-2 gap-4 list-none mb-8 md:max-w-180 md:mx-auto md:grid-cols-4 md:gap-x-5">
            <TodaysDetail title="Feels Like" value={18} valueSuffix="°" />
            <TodaysDetail title="Humidity" value={46} valueSuffix="%" />
            <TodaysDetail title="Wind" value={14} valueSuffix=" km/h" />
            <TodaysDetail title="Precipitation" value={0} valueSuffix=" mm" />
          </ul>

          <div className="mb-8 md:max-w-180 md:mx-auto">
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

        <aside className="py-5 px-4 bg-neutral-800 rounded-3xl md:max-w-180 md:mx-auto md:py-6 mb-20">
          <div className="flex justify-between items-center mb-4">
            <p className="font-semibold text-[20px]">Hourly Forecast</p>
            <Dropdown title={<p>Tuesday</p>}>
              <span>Stuff</span>
            </Dropdown>
          </div>
          <ul className="list-none max-h-171 overflow-y-scroll scrollbar-thin">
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
