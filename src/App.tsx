import styles from './App.module.css'
import BackgroundVideo from './components/backgroundVideo/backgroundVideo';
import DetailsWeather from './components/DetailsWeather/DetailsWeather';
import Form from './components/Form/Form';
import useWeather from './hooks/useWather'

function App() {
  
  const { fetchWeather, state } = useWeather()

  return (
    <>
      <BackgroundVideo/>

      <main className={styles.page}>
        <h1 className={styles.title}>Buscador de clima</h1>
        <Form fetchWeather={fetchWeather} status={state.status} />
        {state.status === 'success' && <DetailsWeather weather={state.weather} />}
      </main>
    </>
  )
}

export default App
