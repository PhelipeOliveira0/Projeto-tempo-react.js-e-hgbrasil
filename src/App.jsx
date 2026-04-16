import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import "./App.css";
import { useEffect, useState } from "react";

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

function App() {

  const [weather, setWeather]= useState(null);
  const [city, setCity] = useState("São paulo, SP")
  
  useEffect(()=>{

    async function  fetchWeather() {
      try {
        const response = await fetch(`https://api.hgbrasil.com/weather?format=json-cors&key=${API_KEY}&city_name=${city}`);
        const data = await response.json();
        if(data.results){
          setWeather(data.results);
        } 
      } catch (error) {
        console.error("Erro ao buscar dados da API", error)
      }
    }
    fetchWeather();
  },[city])
  
  function updateCity(formData){
    setCity(formData.get("city"))
  }

  return (
    <div className="app-container">
      <SearchBar city={city} search={updateCity}/>
      {weather &&
        <>
          <h1>{weather.city}</h1>
          <h2>Nascer do Sol: {weather.forecast[0].sunrise} | Pôr do Sol {weather.forecast[0].sunset}</h2>
          
          <WeatherCard weather={weather} />
        </>
        }

     </div>
  );

}

export default App;
