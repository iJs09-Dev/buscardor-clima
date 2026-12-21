import axios from 'axios'
import { useRef, useState } from 'react'
import { z } from 'zod'
import type { SearchType, WeatherSearchState } from '../types'
import { WeatherSchema } from '../schema/SchemaWeather'

const locationsSchema = z.array(z.object({ lat: z.number(), lon: z.number() }))
const requestTimeout = 10000

export default function useWeather() {
    const [state, setState] = useState<WeatherSearchState>({ status: 'idle' })
    const latestSearch = useRef(0)

    const fetchWeather = async ({ city, country }: SearchType) => {
        const request = ++latestSearch.current
        const cityName = city.trim()
        if (!cityName || !country) {
            setState({ status: 'invalid' })
            return
        }
        setState({ status: 'loading' })
        const appid = import.meta.env.VITE_API_KEY

        try {
            const { data } = await axios.get('https://api.openweathermap.org/geo/1.0/direct', {
                params: { q: `${cityName},${country}`, appid },
                timeout: requestTimeout
            })
            if (request !== latestSearch.current) return
            const [location] = locationsSchema.parse(data)
            if (!location) {
                setState({ status: 'not-found' })
                return
            }

            const { data: report } = await axios.get('https://api.openweathermap.org/data/2.5/weather', {
                params: { lat: location.lat, lon: location.lon, appid, lang: 'es' },
                timeout: requestTimeout
            })
            if (request !== latestSearch.current) return
            setState({ status: 'success', weather: WeatherSchema.parse(report) })
        } catch (error) {
            if (request !== latestSearch.current) return
            const connectionFailed = axios.isAxiosError(error) && !error.response
            setState({ status: connectionFailed ? 'network-error' : 'service-error' })
        }
    }

    return { fetchWeather, state }
}
