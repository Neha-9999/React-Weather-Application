import React from "react";
import { useWeather } from "../context/Weather";

const Card = () => {
  const weather = useWeather();
  const { data, loading, error } = weather; 

  if (loading) {
    return <div className="card loading-card">Loading weather data...</div>;
  }

  if (error) {
    return <div className="card error-card">Error: {error}</div>;
  }

  if (!data) {
    return <div className="card placeholder-card">Enter a city to see weather!</div>;
  }

  return (
    <div className="card">
      <h5>
        {data.location?.name}, {data.location?.region}, {data.location?.country}
      </h5>
      <img src={data.current?.condition?.icon} alt={data.current?.condition?.text || "weather icon"} />
      <h2>{data.current?.temp_c}°C</h2>
      <p>{data.current?.condition?.text}</p>

      
      <div className="forecast-container">
        {data.forecast?.forecastday?.map((day, index) => (
          <div className="forecast-day" key={index}>
            <p>{new Date(day.date).toLocaleDateString("en-US", { weekday: "short" })}</p>
            <img src={day.day.condition.icon} alt={day.day.condition.text || "forecast icon"} />
            <p>{day.day.avgtemp_c}°C</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Card;