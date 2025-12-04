import { Profiler, useRef, useState } from "react"
import Hero from "./components/Hero"
import SearchBar from "./components/SearchBar"
import useFetch from "./hooks/useFetch";
import type { IWeatherData } from "./types/weather.types";

function App() {

  const [city, setCity] = useState("Bhopal");
  const searchBox = useRef<null | HTMLInputElement>(null);

  const url = `https://api.weatherapi.com/v1/forecast.json?key=d78e57f3fcfd408a93873202250412&q=${city}&days=4`;
  const { loading, data, error } = useFetch<IWeatherData>(url);

  const handleSearch = () => {
    const newCity = searchBox.current?.value || "Delhi";
    setCity(newCity);
  }

  return (
    
    <div className="w-7xl h-screen mx-auto flex flex-col gap-5 justify-center items-center p-5">
      <SearchBar setCity={setCity} handleSearch={handleSearch} searchBox={searchBox} />
      <Hero city={city} data={data} loading={loading} error={error} />
    </div>
  )
}

export default App