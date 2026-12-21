import {z} from 'zod'
import { WeatherSchema } from "../schema/SchemaWeather";

export type Country = {
    code: string,
    name: string
}

export type SearchType = {
    city: string,
    country: string
}

export type WeatherType = z.infer< typeof WeatherSchema >

export type WeatherSearchState =
    | { status: 'idle' | 'invalid' | 'loading' | 'not-found' | 'network-error' | 'service-error' }
    | { status: 'success'; weather: WeatherType }
