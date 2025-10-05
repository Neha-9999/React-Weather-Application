const API_KEY = "ee88e3a205ca485d831173434250310";
const BASE_URL = "https://api.weatherapi.com/v1";

export const getWeatherDataForCity = async (city) => {
  
  if (!city || typeof city !== 'string' || city.trim() === "") {
    console.warn("getWeatherDataForCity: No valid city name provided.");
    throw new Error("City name cannot be empty.");
  }

  const encodedCity = encodeURIComponent(city.trim()); 

  const requestUrl = `${BASE_URL}/forecast.json?key=${API_KEY}&q=${encodedCity}&days=5&aqi=yes`;

  console.log("Attempting to fetch weather data from:", requestUrl); 

  try {
    const response = await fetch(requestUrl);

    if (!response.ok) {
      
      let errorDetails = `HTTP Status: ${response.status} ${response.statusText}`;
      let apiErrorMessage = "Unknown API error";

      try {
        const errorBody = await response.json(); 
        if (errorBody && errorBody.error && errorBody.error.message) {
          apiErrorMessage = errorBody.error.message;
        }
        console.error("Weather API detailed error response:", errorBody);
      } catch (jsonError) {
        
        const rawErrorText = await response.text();
        apiErrorMessage = rawErrorText.substring(0, 200) + (rawErrorText.length > 200 ? "..." : ""); // Truncate long messages
        console.error("Weather API raw error response:", rawErrorText);
      }

   
      throw new Error(`Failed to fetch weather data: ${apiErrorMessage} (${errorDetails})`);
    }

   
    const data = await response.json();
    
    return data;

  } catch (networkError) {
   
    console.error("Network or fetch operation failed:", networkError);
    throw new Error(`Network error or unexpected issue: ${networkError.message}`);
  }
};