const weatherForm = document.getElementsByClassName("weatherFrom");
let cityInput = document.getElementById("cityInput");
let card = document.getElementsByClassName("card");
const apiKey = '697552d58322a8752e43f86a96914d51';

weatherForm[0].addEventListener("submit", async e => {
  e.preventDefault();
  let city = cityInput.value;
  if(city){
    try{
        let weatherData = await getWeatherData(city);
        updateWeatherCard(weatherData);

    }
    catch(error){
      alert("Error fetching weather data");
    }

  }
  else{
    alert("Please enter a valid city name");
  }
});

async function getWeatherData(city){
    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`;
    const response = await fetch(apiUrl);
    if(!response.ok){
      throw new Error("Network response was not ok");
    }
    const data = await response.json();
    console.log(data);
    return data;
}
function updateWeatherCard(data){
    const tempInCelsius = (data.main.temp - 273.15).toFixed(2);
    const weatherIcon = `https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`;
    const weatherMain = data.weather[0].main.toLowerCase();
    
    // Define color schemes for each weather condition
    let colors = {
        bgGradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        inputBg: '#ffffff',
        inputText: '#333',
        inputBorder: '#667eea',
        buttonGradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        buttonHover: '#667eea',
        cardGradient: 'rgba(102, 126, 234, 0.95)',
        cardBg2: 'rgba(118, 75, 162, 0.95)'
    };
    
    // Change colors based on weather condition
    switch(weatherMain){
        case 'clear':
            colors = {
                bgGradient: 'linear-gradient(135deg, #FFB347 0%, #FFA500 100%)',
                inputBg: '#fff9e6',
                inputText: '#333',
                inputBorder: '#FFA500',
                buttonGradient: 'linear-gradient(135deg, #FF8C00 0%, #FF6347 100%)',
                buttonHover: '#FF8C00',
                cardGradient: 'rgba(255, 140, 0, 0.95)',
                cardBg2: 'rgba(255, 69, 0, 0.95)'
            };
            break;
        case 'clouds':
            colors = {
                bgGradient: 'linear-gradient(135deg, #A0AEC0 0%, #718096 100%)',
                inputBg: '#f3f4f6',
                inputText: '#1f2937',
                inputBorder: '#718096',
                buttonGradient: 'linear-gradient(135deg, #718096 0%, #4b5563 100%)',
                buttonHover: '#718096',
                cardGradient: 'rgba(113, 128, 150, 0.95)',
                cardBg2: 'rgba(75, 85, 99, 0.95)'
            };
            break;
        case 'rain':
            colors = {
                bgGradient: 'linear-gradient(135deg, #4C5F8C 0%, #2D3E50 100%)',
                inputBg: '#e0e7ff',
                inputText: '#1e293b',
                inputBorder: '#4C5F8C',
                buttonGradient: 'linear-gradient(135deg, #3b82f6 0%, #1e40af 100%)',
                buttonHover: '#3b82f6',
                cardGradient: 'rgba(76, 95, 140, 0.95)',
                cardBg2: 'rgba(45, 62, 80, 0.95)'
            };
            break;
        case 'drizzle':
            colors = {
                bgGradient: 'linear-gradient(135deg, #5A7BA0 0%, #3E5C76 100%)',
                inputBg: '#e0f2fe',
                inputText: '#0c2d4a',
                inputBorder: '#5A7BA0',
                buttonGradient: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)',
                buttonHover: '#0ea5e9',
                cardGradient: 'rgba(90, 123, 160, 0.95)',
                cardBg2: 'rgba(62, 92, 118, 0.95)'
            };
            break;
        case 'thunderstorm':
            colors = {
                bgGradient: 'linear-gradient(135deg, #2C1B47 0%, #1A0B2E 100%)',
                inputBg: '#f3e8ff',
                inputText: '#2e1065',
                inputBorder: '#7c3aed',
                buttonGradient: 'linear-gradient(135deg, #7c3aed 0%, #6d28d9 100%)',
                buttonHover: '#7c3aed',
                cardGradient: 'rgba(44, 27, 71, 0.95)',
                cardBg2: 'rgba(26, 11, 46, 0.95)'
            };
            break;
        case 'snow':
            colors = {
                bgGradient: 'linear-gradient(135deg, #E8F4F8 0%, #B8E6F0 100%)',
                inputBg: '#ffffff',
                inputText: '#0c4a6e',
                inputBorder: '#0ea5e9',
                buttonGradient: 'linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)',
                buttonHover: '#06b6d4',
                cardGradient: 'rgba(6, 182, 212, 0.95)',
                cardBg2: 'rgba(8, 145, 178, 0.95)'
            };
            break;
        case 'mist':
        case 'smoke':
        case 'haze':
        case 'dust':
        case 'fog':
        case 'sand':
        case 'ash':
        case 'squall':
        case 'tornado':
            colors = {
                bgGradient: 'linear-gradient(135deg, #9CA3AF 0%, #6B7280 100%)',
                inputBg: '#f9fafb',
                inputText: '#374151',
                inputBorder: '#9CA3AF',
                buttonGradient: 'linear-gradient(135deg, #6B7280 0%, #4B5563 100%)',
                buttonHover: '#6B7280',
                cardGradient: 'rgba(107, 114, 128, 0.95)',
                cardBg2: 'rgba(75, 85, 99, 0.95)'
            };
            break;
    }
    
    // Apply background color
    document.body.style.background = colors.bgGradient;
    
    // Apply input styling
    const inputElement = document.getElementById("cityInput");
    inputElement.style.backgroundColor = colors.inputBg;
    inputElement.style.color = colors.inputText;
    inputElement.style.borderColor = colors.inputBorder;
    
    // Apply button styling
    const buttons = document.querySelectorAll("button");
    buttons.forEach(btn => {
        btn.style.background = colors.buttonGradient;
    });
    
    // Apply card styling
    card[0].style.background = `linear-gradient(135deg, ${colors.cardGradient} 0%, ${colors.cardBg2} 100%)`;
    card[0].style.display = "block";
    card[0].innerHTML = `
    <div class="weatherIcon">
        <img src="${weatherIcon}" alt="Weather Icon">
    </div>
    <div class="weatherInfo">
        <h2>${data.name}, ${data.sys.country}</h2>
        <p>Temperature: ${tempInCelsius} °C</p>
        <p>Weather: ${data.weather[0].description}</p>
        <p>Humidity: ${data.main.humidity}%</p>
        <p>Wind Speed: ${data.wind.speed} m/s</p>
    </div>
    `;
}