import Header from "./components/Header/Header";
import Search from "./components/Search/Search";
import Today from "./components/Today/Today";
import TodaysDetail from "./components/TodaysDetail/TodaysDetail";
import DailyItem from "./components/DailyItem/DailyItem";

const App = () => {
  return (
    <>
      <Header />
      <main className="px-4">
        <Search />
        <Today
          location="Berlin, Germany"
          day="Tuesday, Aug 5, 2025"
          weatherType="sunny"
          temperature={20}
        />
        <ul className="grid grid-cols-2 gap-4 list-none mb-8">
          <TodaysDetail title="Feels Like" value={18} valueSuffix="°" />
          <TodaysDetail title="Humidity" value={46} valueSuffix="%" />
          <TodaysDetail title="Wind" value={14} valueSuffix=" km/h" />
          <TodaysDetail title="Precipitation" value={0} valueSuffix=" mm" />
        </ul>
        <div className="mb-8">
          <p className="mb-5">Daily forecast</p>
          <ul className="grid grid-cols-3 gap-4 list-none mb-8">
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
    </>
  );
};

export default App;
