import {z} from 'zod';

export const WeatherSchema = z.object({
    name: z.string(),
    main: z.object({
        temp: z.number(),
        temp_max: z.number(),
        temp_min: z.number()
    }),
    weather: z.array(
        z.object({
            main: z.string(),
            description: z.string(),
            icon: z.string().min(1)
        })
    ).min(1)
})
