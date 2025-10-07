import { useState } from 'react';
import { Button, InputGroup, H1  } from '@blueprintjs/core';
import "./App.css"
import { Container, Title, CustomButton } from './App.styled';
import { ICON_LARGE } from '@blueprintjs/core/lib/esm/common/classes';

export default function App() {

    const [city, setCity] = useState("");
    const [weatherData, setWeatherData] = useState(null);
  
    const api_key = import.meta.env.VITE_OPENWEATHER_KEY;
  
    const fetchWeather = async () => {
      try {
        const res = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${api_key}&units=metric`
        );
        const data = await res.json();
        setWeatherData(data);
        setCity("");
      } catch (error) {
        console.log("Error in fetching weather data: ", error);
      }
    };

  return (
    <Container>
      <Title>Weather App</Title>
      <InputGroup type='text' placeholder='Enter a city...' value={city} onChange={(e) => setCity(e.target.value)} />
      <CustomButton intent='primary' onClick={fetchWeather}>Get Weather</CustomButton>
      {weatherData && weatherData.main && (
        <div>
          <h2>{weatherData.name}</h2>
          <p>Temperature: {weatherData.main.temp} °C</p>
          <p>Humidity: {weatherData.main.humidity} %</p>
          <p>Condition: {weatherData.weather[0].description}</p>
        </div>
      )}
    </Container>
  );
}