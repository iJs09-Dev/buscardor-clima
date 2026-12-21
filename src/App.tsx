import styles from './App.module.css'
import BackgroundVideo from './components/backgroundVideo/backgroundVideo';
import DetailsWeather from './components/DetailsWeather/DetailsWeather';
import Form from './components/Form/Form';
import useWeather from './hooks/useWather'

function App() {
  
  const { fetchWeather, weather } = useWeather()

  return (
    <>
      <BackgroundVideo/>

      <h1 className={styles.tittle}>Buscador de clima</h1>

      <div className={styles.container}>
          <Form
            fetchWeather={fetchWeather}
          />
          <DetailsWeather weather={weather}/>
      </div>
    </>
  )
}

export default App
