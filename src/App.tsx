import Header from "./components/Header/Header";
import Search from "./components/Search/Search";
import Today from "./components/Today/Today";
import TodaysDetail from "./components/TodaysDetail/TodaysDetail";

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
        <div>
          <p>Daily forecast</p>
          <ul></ul>
        </div>
      </main>
    </>
  );
};

export default App;
