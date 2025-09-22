export default function WeatherForm({city, setCity, fetchWeather}) { 
    function handleChange(e) {
         setCity(e.target.value);
    };
 
    function handleSubmit(e) {
         e.preventDefault();
         // Function that makes the API call to fetch the weather data
         fetchWeather()
         setCity("")
    }
 
   return (
     <form className="weatherForm" onSubmit={handleSubmit}>
         <input type="text" placeholder="Enter city name" onChange={handleChange} value={city} />
         <button>Get Weather</button>
     </form>
   )
 }