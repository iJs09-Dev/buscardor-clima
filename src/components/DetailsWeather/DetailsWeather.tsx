import type { WeatherType } from "../../types";
import { temperature } from "../../utils/temperature";
import styles from './DetailsWeather.module.css'

type weatherProps = {
    weather : WeatherType
}

export default function DetailsWeather( {weather} : weatherProps ) {
  return (
    <div className={styles.container}>

    <p className={styles.city}>
        {weather.name}
    </p>

    <div className={styles.weatherInfo}>

        <div className={styles.condition}>
            <p className={styles.main}>
                {weather.weather[0].main}
            </p>

            <p className={styles.description}>
                {weather.weather[0].description}
            </p>
        </div>

        <img
            className={styles.icon}
            src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
            alt={weather.weather[0].main}
        />

    </div>

    <div className={styles.temperatures}>

        <div className={styles.temperature}>
            <span>Actual</span>
            <p>{temperature(weather.main.temp).toFixed(0)}&deg;</p>
        </div>

        <div className={styles.temperature}>
            <span>Máxima</span>
            <p>{temperature(weather.main.temp_max).toFixed(0)}&deg;</p>
        </div>

        <div className={styles.temperature}>
            <span>Mínima</span>
            <p>{temperature(weather.main.temp_min).toFixed(0)}&deg;</p>
        </div>

    </div>

</div>
  )
}
