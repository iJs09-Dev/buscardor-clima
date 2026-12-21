# Buscador de clima

Aplicación web para consultar el **tiempo actual** por ciudad y país. Muestra el nombre de la localidad, una descripción del tiempo en español, un icono y las temperaturas actual, máxima y mínima en grados Celsius, redondeadas al entero más cercano.

Los valores máximo y mínimo corresponden a la [observación actual de OpenWeather](https://openweathermap.org/api/current). No representan un pronóstico diario.

## Ejecutar en local

Necesitas Node.js, pnpm y una [clave de API de OpenWeather](https://home.openweathermap.org/api_keys). La compilación se comprobó con Node.js 24.19.0 y pnpm 11.21.0.

1. Desde la raíz del proyecto, instala las dependencias con el archivo de bloqueo del repositorio.

   ```sh
   pnpm install --frozen-lockfile
   ```

2. Crea o edita `.env.local` junto a `package.json` y sustituye el valor de ejemplo por tu clave.

   ```dotenv
   VITE_API_KEY=tu_clave_de_openweather
   ```

3. Ejecuta `pnpm dev` y abre la URL que indique Vite en la terminal. Si cambias la clave, reinicia el servidor.

4. Escribe **San José**, selecciona **Costa Rica** y pulsa **Consultar Clima**. También puedes buscar en Estados Unidos, México, Argentina, Colombia, España y Perú.

## Comandos

| Comando | Función |
| --- | --- |
| `pnpm dev` | Inicia el servidor de desarrollo de Vite. |
| `pnpm lint` | Revisa el código con ESLint. |
| `pnpm build` | Comprueba los tipos con TypeScript y genera la aplicación en `dist/`. |
| `pnpm preview` | Sirve la última compilación en local. Ejecuta antes `pnpm build`. |

El proyecto todavía no incluye pruebas automatizadas.

## Cómo funciona la búsqueda

1. [Form](src/components/Form/Form.tsx) recoge la ciudad y uno de los países de la [lista de países](src/data/countries.ts). Antes de consultar, se comprueba que ambos campos tengan valor.
2. El hook [useWeather](src/hooks/useWather.ts) usa Axios para consultar `/geo/1.0/direct` con la ciudad y el código de país. Toma las coordenadas de la primera coincidencia.
3. Con esas coordenadas, el hook consulta `/data/2.5/weather`. [WeatherSchema](src/schema/SchemaWeather.ts) valida los datos meteorológicos con Zod antes de actualizar el estado de React.
4. [DetailsWeather](src/components/DetailsWeather/DetailsWeather.tsx) muestra la descripción en español y el icono de la primera condición y [convierte las temperaturas](src/utils/temperature.ts) de kelvin a Celsius. La interfaz utiliza CSS Modules y un vídeo de fondo local.

Al iniciar una consulta se oculta el resultado anterior y aparece «Buscando el clima…». La tarjeta se muestra cuando llega una respuesta válida. Si la ciudad no tiene coincidencias, falla la conexión o el servicio devuelve datos inválidos, aparece un mensaje debajo del botón. Podés corregir los campos o repetir la consulta. Solo la búsqueda más reciente actualiza la pantalla.

## Limitaciones actuales

- **La clave es visible en el navegador.** Git ignora `.env.local`, pero [Vite incluye las variables `VITE_*` en el código del cliente](https://vite.dev/guide/env-and-mode). Para mantener la clave privada, realiza las consultas desde un servidor que la almacene fuera del cliente.
