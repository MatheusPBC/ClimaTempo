import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';
import { GeoapifyGeocoderAutocomplete, GeoapifyContext } from '@geoapify/react-geocoder-autocomplete';
import '@geoapify/geocoder-autocomplete/styles/minimal.css';

const capitalCities = [
  'Tokyo', 'Delhi', 'Shanghai', 'São Paulo', 'Mumbai', 'Mexico City', 'Beijing', 'Osaka', 'Cairo', 'New York', 'Dhaka', 'Karachi', 'Buenos Aires', 'Kolkata', 'Istanbul', 'Chongqing', 'Lagos', 'Manila', 'Rio de Janeiro', 'Tianjin', 'Kinshasa', 'Guangzhou', 'Los Angeles', 'Moscow', 'Shenzhen', 'Lahore', 'Bangalore', 'Paris', 'Bogotá', 'Jakarta', 'Chennai', 'Lima', 'Bangkok', 'Seoul', 'Nagoya', 'Hyderabad', 'London', 'Tehran', 'Chicago', 'Chengdu', 'Nanjing', 'Wuhan', 'Ho Chi Minh City', 'Luanda', 'Ahmedabad', 'Kuala Lumpur', 'Hong Kong', 'Dongguan', 'Foshan', 'Hangzhou', 'Riyadh', 'Shenyang', 'Baghdad', 'Santiago', 'Surat', 'Madrid', 'Suzhou', 'Pune', 'Harbin', 'Houston', 'Dallas', 'Toronto', 'Dar es Salaam', 'Miami', 'Belo Horizonte', 'Singapore', 'Philadelphia', 'Atlanta', 'Fukuoka', 'Khartoum', 'Barcelona', 'Johannesburg', 'Saint Petersburg', 'Qingdao', 'Dalian', 'Washington', 'Yangon', 'Alexandria', 'Jinan', 'Guadalajara'];

function getWeatherInterpretation(code: number) {
  const descriptions: { [key: number]: { desc: string; icon: string } } = {
    0: { desc: 'Céu limpo', icon: '☀️' },
    1: { desc: 'Principalmente limpo', icon: '🌤️' },
    2: { desc: 'Parcialmente nublado', icon: '⛅️' },
    3: { desc: 'Nublado', icon: '☁️' },
    45: { desc: 'Nevoeiro', icon: '🌫️' },
    48: { desc: 'Nevoeiro depositado', icon: '🌫️' },
    51: { desc: 'Chuvisco leve', icon: '🌦️' },
    53: { desc: 'Chuvisco moderado', icon: '🌦️' },
    55: { desc: 'Chuvisco denso', icon: '🌦️' },
    56: { desc: 'Chuvisco gelado leve', icon: '🥶' },
    57: { desc: 'Chuvisco gelado denso', icon: '🥶' },
    61: { desc: 'Chuva leve', icon: '🌧️' },
    63: { desc: 'Chuva moderada', icon: '🌧️' },
    65: { desc: 'Chuva forte', icon: '🌧️' },
    66: { desc: 'Chuva gelada leve', icon: '🥶' },
    67: { desc: 'Chuva gelada forte', icon: '🥶' },
    71: { desc: 'Neve leve', icon: '🌨️' },
    73: { desc: 'Neve moderada', icon: '🌨️' },
    75: { desc: 'Neve forte', icon: '🌨️' },
    77: { desc: 'Grãos de neve', icon: '🌨️' },
    80: { desc: 'Pancadas de chuva leves', icon: '🌧️' },
    81: { desc: 'Pancadas de chuva moderadas', icon: '🌧️' },
    82: { desc: 'Pancadas de chuva violentas', icon: '🌧️' },
    85: { desc: 'Pancadas de neve leves', icon: '🌨️' },
    86: { desc: 'Pancadas de neve fortes', icon: '🌨️' },
    95: { desc: 'Trovoada', icon: '⛈️' },
    96: { desc: 'Trovoada com granizo leve', icon: '⛈️' },
    99: { desc: 'Trovoada com granizo forte', icon: '⛈️' },
  };
  return descriptions[code] || { desc: 'Não disponível', icon: '🤷' };
}

function App() {
  const [city, setCity] = useState('São Paulo');
  const [weatherData, setWeatherData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [randomCapitalsWeather, setRandomCapitalsWeather] = useState<any[]>([]);

  const fetchWeather = (searchCity: string, isMainCity: boolean = true) => {
    if (isMainCity) setLoading(true);
    return axios.get(`http://127.0.0.1:8000/weather/${searchCity}`)
      .then(response => {
        if (isMainCity) {
          setWeatherData(response.data);
          setCity(searchCity);
          setLoading(false);
        }
        return { city: searchCity, data: response.data };
      })
      .catch(error => {
        console.error(`There was an error fetching the data for ${searchCity}!`, error);
        if (isMainCity) setLoading(false);
        return null;
      });
  };

  useEffect(() => {
    fetchWeather(city);

    const shuffled = [...capitalCities].sort(() => 0.5 - Math.random());
    const selectedCapitals = shuffled.slice(0, 3);

    Promise.all(selectedCapitals.map(capital => fetchWeather(capital, false)))
      .then(results => {
        setRandomCapitalsWeather(results.filter(r => r));
      });

  }, []);

  function handleSelect(value: any) {
    if (value) {
      fetchWeather(value.properties.city);
    }
  }

  return (
    <GeoapifyContext apiKey={process.env.REACT_APP_GEOAPIFY_API_KEY}>
      <div className="container mt-5">
        <div className="row justify-content-center">
          <div className="col-md-6">
            <div className="card">
              <div className="card-body">
                <div className="header-container text-center">
                  <h1 className="card-title">Previsão do Tempo</h1>
                  <div className="search-bar-container mb-3">
                    <GeoapifyGeocoderAutocomplete
                      placeholder="Digite uma cidade..."
                      placeSelect={handleSelect}
                    />
                  </div>
                </div>
                {loading ? (
                  <div className="text-center">
                    <div className="spinner-border" role="status">
                      <span className="visually-hidden">Loading...</span>
                    </div>
                  </div>
                ) : weatherData && (
                  <div className="text-center">
                    <h2>{city}</h2>
                    <p className="lead">{getWeatherInterpretation(weatherData.current.weather_code).desc}</p>
                    <h3>{weatherData.current.temperature_2m}°C</h3>
                    <hr />
                    <div className="row mt-4">
                      {weatherData.daily.time.slice(0, 5).map((date: string, index: number) => (
                        <div className="col" key={date}>
                          <h6>{new Date(date).toLocaleDateString('pt-BR', { weekday: 'short' })}</h6>
                          <p style={{fontSize: '2rem'}}>{getWeatherInterpretation(weatherData.daily.weather_code[index]).icon}</p>
                          <p>{weatherData.daily.temperature_2m_max[index]}° / {weatherData.daily.temperature_2m_min[index]}°</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="row mt-5" style={{ minHeight: '200px' }}>
          <h2 className="text-center mb-4">Capitais pelo Mundo</h2>
          {randomCapitalsWeather.map((capitalWeather, index) => (
            <div className="col-md-4" key={index}>
              <div className="card mb-4">
                <div className="card-body text-center">
                  {capitalWeather.data ? (
                    <div>
                      <p style={{fontSize: '2rem'}}>{getWeatherInterpretation(capitalWeather.data.current.weather_code).icon}</p>
                      <h5>{capitalWeather.city}</h5>
                      <p>{capitalWeather.data.daily.temperature_2m_max[0]}° / {capitalWeather.data.daily.temperature_2m_min[0]}°</p>
                    </div>
                  ) : (
                    <p>Erro</p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="row mt-5 mb-5">
          <h2 className="text-center mb-4">Dicas Climáticas</h2>
          <div id="climateTipsCarousel" className="carousel slide" data-bs-ride="carousel">
            <div className="carousel-inner">
              <div className="carousel-item active">
                <div className="d-block w-100 p-5 text-center bg-white rounded-3">
                  <h5>Reduza o consumo de energia</h5>
                  <p>Desligue as luzes e aparelhos eletrônicos quando não estiverem em uso para diminuir sua pegada de carbono.</p>
                </div>
              </div>
              <div className="carousel-item">
                <div className="d-block w-100 p-5 text-center bg-white rounded-3">
                  <h5>Use transporte sustentável</h5>
                  <p>Opte por caminhar, andar de bicicleta ou usar o transporte público. Menos carros significam menos emissões.</p>
                </div>
              </div>
              <div className="carousel-item">
                <div className="d-block w-100 p-5 text-center bg-white rounded-3">
                  <h5>Economize água</h5>
                  <p>Pequenas ações, como fechar a torneira ao escovar os dentes, têm um grande impacto na conservação dos recursos hídricos.</p>
                </div>
              </div>
            </div>
            <button className="carousel-control-prev" type="button" data-bs-target="#climateTipsCarousel" data-bs-slide="prev">
              <span className="carousel-control-prev-icon" aria-hidden="true"></span>
              <span className="visually-hidden">Previous</span>
            </button>
            <button className="carousel-control-next" type="button" data-bs-target="#climateTipsCarousel" data-bs-slide="next">
              <span className="carousel-control-next-icon" aria-hidden="true"></span>
              <span className="visually-hidden">Next</span>
            </button>
          </div>
        </div>

      </div>
    </GeoapifyContext>
  );
}

export default App;
