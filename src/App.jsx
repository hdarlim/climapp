import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [cidade, setCidade] = useState('Sao Paulo');
  const [inputCidade, setInputCidade] = useState('');
  const [clima, setClima] = useState(null);
  const [loading, setLoading] = useState(false);
  const [erro, setErro] = useState('');

  // função async para consumir a API do clima
  const buscarClima = async (nomeCidade) => {
    if (!nomeCidade) return;
    
    setLoading(true);
    setErro('');
    try {
      // API wttr.in retorna JSON
      const response = await fetch(`https://wttr.in/${encodeURIComponent(nomeCidade)}?format=j1`);
      
      if (!response.ok) {
        throw new Error('Cidade não encontrada');
      }
      
      const data = await response.json();
      setClima(data);
    } catch (err) {
      setErro('Não foi possível encontrar essa cidade. Tente outra!');
      setClima(null);
    }
    setLoading(false);
  };

  useEffect(() => {
    buscarClima(cidade);
  }, [cidade]); 

  const handleBuscar = (e) => {
    e.preventDefault();
    if (inputCidade.trim() !== '') {
      buscarClima(inputCidade);
    }
  };

  return (
    <div className="app-container">
      <div className="card">
        <h1>🌤️ ClimApp</h1>
        <p className="subtitle">Consulte o tempo em qualquer lugar do mundo</p>

        <form onSubmit={handleBuscar} className="search-form">
          <input
            type="text"
            placeholder="Digite o nome da cidade (Ex: Liubliana)..."
            value={inputCidade}
            onChange={(e) => setInputCidade(e.target.value)}
            className="clima-input"
          />
          <button type="submit" disabled={loading} className="clima-button">
            {loading ? 'Buscando...' : 'Pesquisar'}
          </button>
        </form>

        <div className="info-area">
          {loading && <p className="loading-text">Consultando os satélites...</p>}
          
          {erro && <p className="error-text">{erro}</p>}

          {clima && !loading && !erro && (
            <div className="weather-result">
              <h2>{inputCidade ? inputCidade : 'São Paulo'}</h2>
              <div className="temp-display">
                <span className="temp-number">
                  {clima.current_condition[0].temp_C}
                </span>
                <span className="temp-unit">°C</span>
              </div>
              <p className="weather-desc">
                Sensação térmica: {clima.current_condition[0].FeelsLikeC}°C
              </p>
              <div className="weather-details">
                <p>💧 Umidade: {clima.current_condition[0].humidity}%</p>
                <p>💨 Vento: {clima.current_condition[0].windspeedKmph} km/h</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;