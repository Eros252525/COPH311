import { useState } from "react";
import "./App.css";

export default function App() {
  const [temperature, setTemperature] = useState(25);
  const [unit, setUnit] = useState("C");

  const convertTemperature = () => {
    let celsius;

    if (unit === "C") {
      celsius = temperature;
    } else if (unit === "F") {
      celsius = ((temperature - 32) * 5) / 9;
    } else {
      celsius = temperature - 273.15;
    }

    return {
      celsius,
      fahrenheit: (celsius * 9) / 5 + 32,
      kelvin: celsius + 273.15,
    };
  };

  const result = convertTemperature();

  const getThermometerHeight = () => {
    const normalized = Math.min(
      Math.max((result.celsius + 50) / 150, 0),
      1
    );
    return `${normalized * 100}%`;
  };

  const getStatus = () => {
    if (result.celsius <= 0) return "Freezing Point";
    if (result.celsius < 25) return "Cold";
    if (result.celsius < 40) return "Normal";
    if (result.celsius < 70) return "Hot";
    return "Extreme Heat";
  };

  return (
    <div className="container">
      <div className="science-card">

        <div className="header">
          <h1>🧪 Scientific Temperature Converter</h1>
          <p>
            Advanced temperature conversion system featuring
            real-time scientific calculations, thermal analysis,
            and dynamic temperature visualization.
          </p>
        </div>

        <div className="controls">

          <div className="input-group">
            <label>Temperature Value</label>

            <input
              type="number"
              value={temperature}
              onChange={(e) => setTemperature(Number(e.target.value))}
            />
          </div>

          <div className="input-group">
            <label>Input Scale</label>

            <select
              value={unit}
              onChange={(e) => setUnit(e.target.value)}
            >
              <option value="C">Celsius (°C)</option>
              <option value="F">Fahrenheit (°F)</option>
              <option value="K">Kelvin (K)</option>
            </select>
          </div>
        </div>

        <div className="dashboard">

          {/* Thermometer */}
          <div className="thermo-section">

            <div className="thermometer">

              <div className="scale">
                <span>100°C</span>
                <span>75°C</span>
                <span>50°C</span>
                <span>25°C</span>
                <span>0°C</span>
                <span>-25°C</span>
                <span>-50°C</span>
              </div>

              <div className="tube">
                <div
                  className="mercury"
                  style={{ height: getThermometerHeight() }}
                ></div>

                <div className="bulb"></div>
              </div>
            </div>

            <div className="status">
              <h2>{getStatus()}</h2>
            </div>
          </div>

          <div className="results">

            <div className="result-card celsius">
              <h3>Celsius</h3>
              <p>{result.celsius.toFixed(2)} °C</p>
            </div>

            <div className="result-card fahrenheit">
              <h3>Fahrenheit</h3>
              <p>{result.fahrenheit.toFixed(2)} °F</p>
            </div>

            <div className="result-card kelvin">
              <h3>Kelvin</h3>
              <p>{result.kelvin.toFixed(2)} K</p>
            </div>

            <div className="formula-box">
              <h3>Scientific Conversion Formula</h3>

              <p>°F = (°C × 9/5) + 32</p>
              <p>K = °C + 273.15</p>
              <p>°C = (°F − 32) × 5/9</p>
            </div>
            <div className="science-info">
              <h3>Temperature Facts</h3>
              <p>Absolute Zero: -273.15°C</p>
              <p> Water Freezing Point: 0°C </p>
              <p>Water Boiling Point: 100°C</p>
            </div>
            <div className="group-members">
                <h3>Group Members</h3>
                <p>Member 1: Jhon Roffie Baldoza</p>
                <p>Member 2: Gian Clarence Bile</p>
                <p>Member 3: Asenath Cruz</p>
                <p>Member 4: Lloyd Steven Gonzales</p>
              </div>
        </div>
        </div>
      </div>
    </div>
  );
}