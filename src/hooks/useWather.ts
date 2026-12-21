import axios from 'axios'
import type { SearchType } from '../types';
import { WeatherSchema } from '../schema/SchemaWeather';
import { useState } from 'react';

const initialState = {
    name: '',
    main: {
        temp: 0,
        temp_max: 0,
        temp_min: 0
    },
    weather: [
        {
            main: '',
            description: '',
            icon: ''
        }
    ]
}

export default function useWeather() {
    //Creamos un state para almacenar los datos de la API
    const [weather, setWeather] = useState(initialState)

    const APIkey = import.meta.env.VITE_API_KEY

    const fetchWeather = async ( search : SearchType ) => {
        
        try {
            const geoURL = `http://api.openweathermap.org/geo/1.0/direct?q=${search.city},${search.country}&appid=${APIkey}`
            
            const {data} = await axios(geoURL)
            
            //Extraemos las coordenadas
            const lat = data[0].lat
            const lon = data[0].lon

            //Realizamos la siguiente llamada
            const weatherURL = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${APIkey}`
            const {data : weatherResult} = await axios(weatherURL)
            
            //Compruebo si el schema es correcto
            const result = WeatherSchema.safeParse(weatherResult)

            console.log(result.data?.weather[0].icon)

            //Debemos almacenar, los datos en un state
            if(result.success){
                setWeather(result.data)
            }

        } catch (error) {
            console.log(error)
        }
    }

    return{
        fetchWeather,
        weather
    }
}
