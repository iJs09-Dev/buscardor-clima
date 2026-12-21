import type React from 'react';
import { countries } from '../../data/countries';
import panelStyles from '../Panel.module.css'
import styles from './Form.module.css'
import { useState } from 'react';
import Alert from '../Alert/Alert';
import type { SearchType, WeatherSearchState } from '../../types';

type FormProps = {
    fetchWeather: (search: SearchType) => Promise<void>
    status: WeatherSearchState['status']
}

const messages = {
    idle: '',
    loading: 'Buscando el clima…',
    invalid: 'Todos los campos son obligatorios',
    'not-found': 'No encontramos esa ciudad. Revisá el nombre y el país.',
    'network-error': 'No se pudo conectar con OpenWeather. Revisá tu conexión y volvé a consultar.',
    'service-error': 'No pudimos obtener los datos del clima. Volvé a consultar en unos minutos.',
    success: ''
}

export default function Form({ fetchWeather, status }: FormProps) {

    //Creamos el state donde almacenamos la informacion
    const [search, setSearch] = useState<SearchType>({
        city: '',
        country: ''
    })

    //Creamos la funcion que obtiene informacion del formulario
    const hanldeChange = (e: React.ChangeEvent<HTMLInputElement> | React.ChangeEvent<HTMLSelectElement>) => {
        setSearch({
            ...search,
            [e.target.name] : e.target.value
        })
    }

    const handleSubmit = ( e: React.SubmitEvent<HTMLFormElement> ) => {
        e.preventDefault()
        fetchWeather(search)
    }

  return (
    <section className={panelStyles.panel}>
        
        <h2 className={styles.title}>Consulta el tiempo desde cualquier lugar</h2>
        
        <p className={styles.description}>
            Ingresá la ciudad y el país para consultar el clima actual
        </p>

      <form 
        className={styles.form}
        onSubmit={ handleSubmit }
        >

        <div className={styles.field}>
          <label htmlFor="city">Ciudad:</label>
          <input 
            id="city"
            name="city"
            type="text"
            placeholder="Ej. San José o Bogotá"
            onChange={hanldeChange}
            value={search.city}
          />
        </div>

        <div className={styles.field}>
            <label htmlFor="country">País:</label>
          <select 
            name="country" 
            id="country"
            onChange={hanldeChange}
            value={search.country}
          >
            <option value="">
              Seleccioná un país
            </option>
            {countries.map( country => (
                <option 
                    key={country.code}
                    value={country.code}
                >
                    {country.name}
                </option>
            ) )}
          </select>
        </div>

        <input className={styles.submit} type="submit" value="Consultar Clima"/>

      </form>
      <div role="status" aria-atomic="true">
        {status === 'loading'
          ? <p className={styles.loading}>{messages.loading}</p>
          : messages[status] && <Alert>{messages[status]}</Alert>}
      </div>
    </section>
  )
}
