import {z} from 'zod'
import { WeatherSchema } from "../schema/SchemaWeather";

export type Country = {
    code: string,
    name: string
}

export type SearchType = {
    city: '',
    country: ''
}

export type WeatherType = z.infer< typeof WeatherSchema >
