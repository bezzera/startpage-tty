
import CollectionComponent from "./components/CollectionComponent";
import DayAndTime from "./components/DayAndTime";
import Data from "./data/data.json";

function App() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center p-8">
      <div className="flex flex-col items-center justify-center gap-8">
        <DayAndTime
          twelveHourClock={Data.twelveHourClock}
          showSeconds={Data.showSeconds}
        />

        <div className="flex flex-col items-center gap-8 md:gap-12 md:flex-row md:items-start">
          {Data.collections.map((collection) => (
            <CollectionComponent collection={collection} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
