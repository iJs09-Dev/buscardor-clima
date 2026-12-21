import type React from 'react';
import { countries } from '../../data/countries';
import styles from './Form.module.css'
import { useState } from 'react';
import Alert from '../Alert/Alert';
import type { SearchType } from '../../types';

type FormProps = {
    fetchWeather: (search: SearchType) => Promise<void>
}

export default function Form({fetchWeather} : FormProps) {

    //Creamos el state donde almacenamos la informacion
    const [search, setSearch] = useState<SearchType>({
        city: '',
        country: ''
    })

    //Creamos el state de la alerta
    const [alert, setAlert] = useState('')

    //Creamos la funcion que obtiene informacion del formulario
    const hanldeChange = (e: React.ChangeEvent<HTMLInputElement> | React.ChangeEvent<HTMLSelectElement>) => {
        setSearch({
            ...search,
            [e.target.name] : e.target.value
        })
    }

    //Creamos la funcion para validar el formulario
    const handleSubmit = ( e: React.SubmitEvent<HTMLFormElement> ) => {
        e.preventDefault()
        
        if(Object.values(search).includes('')){
            setAlert('Todos los campos son obligatorios')
            return
        }

        //Una vez valida el formulario
        //Llama a la API
        fetchWeather(search)

    }

  return (
    <section className={styles.container}>
        
        <h2 className={styles.title}>Consulta el tiempo desde cualquier lugar</h2>
        
        <p className={styles.description}>
            Ingresá la ciudad y el país para obtener los pronósticos del clima
        </p>

        {alert && <Alert>{alert}</Alert>}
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
            placeholder="Ej: New York, San José, Bogotá, etc.."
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
              -- Seleccione --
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

    </section>
  )
}