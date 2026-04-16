import "./styles.css";
const WeatherCard = (props) => {

  let dia;
  switch(props.weather.forecast[0].weekday){
    case "Seg":
      dia = "Segunda-feira";
      break;
    
    case "Ter":
      dia = "Terça-feira"
      break;
    
    case "Qua":
      dia = "Quarta-feira"
      break;
    
    case "Qui":
      dia = "Quinta-feira"
      break;

    case "Sex":
      dia = "Sexta-feira"
      break;
      
    case "Sab":
      dia = "Sabado";
      break;
      
    case "Dom":
      dia = "Domingo"
      break  
  }

  return (
    <section className="weather-card">
      <p>Hoje({props.weather.forecast[0].date})</p>
      <img src={`./icons-weather/${props.weather.condition_slug}.svg`} />
      <h2 className="temperature">{props.weather.temp}°</h2>
      <p className="condition">{props.weather.description}</p>
      <p className="condition">{dia}</p>
      <div className="humidity">
        <div>
          <img src="./humidity.svg" alt="" />
          <p>Umidade: </p>
        </div>
        <span>{props.weather.humidity}%</span>
      </div>
      <div className="min-max">
        <div>
          <img src="./temp.svg" alt="" />
          <p>Min/Max:</p>
        </div>
        <span>{props.weather.forecast[0].min}/{props.weather.forecast[0].max}°</span>
      </div>
    </section>
  );
};

export default WeatherCard;
