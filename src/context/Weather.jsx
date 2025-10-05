import { createContext, useContext, useState, useEffect, useCallback, useRef } from "react";
import { getWeatherDataForCity } from "../api/index";

const WeatherContext = createContext(null);

export const useWeather = () => {
  const context = useContext(WeatherContext);
  if (context === null) {
    throw new Error("useWeather must be used within a WeatherProvider");
  }
  return context;
};

export const WeatherProvider = (props) => {
  const [data, setData] = useState(null);
  const [searchCity, setSearchCity] = useState("");
  const [loading, setLoading] = useState(false); 
  const [error, setError] = useState(null);

 
  const isFirstRender = useRef(true);

  
  const fetchData = useCallback(async (city) => { 
    if (typeof city !== 'string' || city.trim() === "") {
      console.warn("fetchData: No valid city name (or not a string). Skipping API call.");
      setLoading(false); 
      setError("Please enter a valid city name.");
      setData(null);
      return;
    }

    setLoading(true);
    setError(null);
    setData(null);

    try {
      const weatherData = await getWeatherDataForCity(city); // Use the passed city
      setData(weatherData);
      localStorage.setItem("lastCity", city);
    } catch (err) {
      console.error("Error fetching weather data in WeatherProvider:", err);
      setError(err.message || "An unknown error occurred while fetching weather.");
      setData(null);
    } finally {
      setLoading(false);
    }
  }, []); 

  
  useEffect(() => {
    if (isFirstRender.current) { 
      isFirstRender.current = false; 

      const lastCity = localStorage.getItem("lastCity");

      if (typeof lastCity === 'string' && lastCity.trim() !== "") {
        setSearchCity(lastCity);
        fetchData(lastCity); 
      } else {
        const defaultCity = "London";
        console.info(`No last city found or it was invalid. Fetching default city: ${defaultCity}`);
        setSearchCity(defaultCity);
        fetchData(defaultCity); 
      }
    }
  }, [fetchData]); 

  return (
    <WeatherContext.Provider
      value={{
        searchCity,
        data,
        setSearchCity,
        fetchData, 
        loading,
        error,
      }}
    >
      {props.children}
    </WeatherContext.Provider>
  );
};