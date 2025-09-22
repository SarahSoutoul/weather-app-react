import { useState } from 'react';
import './App.css';
import WeatherForm from './components/WeatherForm';
import WeatherCard from './components/WeatherCard';

function App() {
  const [city, setCity] = useState("");
	const [weatherData, setWeatherData] = useState(null);
	
	const fetchWeather = async () => {
    const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${import.meta.env.VITE_APP_API_KEY}&units=metric`);
    const data = await response.json();
	  setWeatherData(data)
  }
  
  return (
	  <div className='App'>
      <WeatherForm city={city} setCity={setCity} fetchWeather={fetchWeather}/>
      <WeatherCard weatherData={weatherData}/>
    </div>
  )
}

export default App