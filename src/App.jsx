import "./App.css";
import Input from "./compenents/input";
import Card from "./compenents/Card";
import Button from "./compenents/Button";
import { useWeather } from "./context/Weather";

function App() {
  const weather = useWeather();

  const handleSearchClick = () => {
    weather.fetchData(weather.searchCity, "App-search-button");
  };

  

  return (
    <>
      <div className="head-container">
        <p>Forecast</p>
        <div>
          
          <Input />

          <Button onClick={handleSearchClick} value="Search" />
        </div>
      </div>

      <Card />
    </>
  );
}

export default App;
