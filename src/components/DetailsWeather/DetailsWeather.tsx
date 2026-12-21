import type { WeatherType } from '../../types'
import { temperature } from '../../utils/temperature'
import panelStyles from '../Panel.module.css'
import styles from './DetailsWeather.module.css'

function celsius(kelvin: number) {
    return Math.round(temperature(kelvin))
}

export default function DetailsWeather({ weather }: { weather: WeatherType }) {
    const { name, main } = weather
    const { description, icon } = weather.weather[0]

    return (
        <section className={`${panelStyles.panel} ${styles.card}`} aria-labelledby="city-name">
            <h2 className={styles.city} id="city-name">{name}</h2>
            <div className={styles.condition}>
                <p>{description}</p>
                <img src={`https://openweathermap.org/img/wn/${icon}@2x.png`} alt="" />
            </div>
            <dl className={styles.temperatures}>
                <div>
                    <dt>Actual</dt>
                    <dd>{celsius(main.temp)} °C</dd>
                </div>
                <div>
                    <dt>Máxima</dt>
                    <dd>{celsius(main.temp_max)} °C</dd>
                </div>
                <div>
                    <dt>Mínima</dt>
                    <dd>{celsius(main.temp_min)} °C</dd>
                </div>
            </dl>
        </section>
    )
}
