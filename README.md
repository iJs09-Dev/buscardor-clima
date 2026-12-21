# Buscador de clima

[Abrir el buscador de clima](https://ijs09-dev.github.io/buscardor-clima/)

Consultá el **tiempo actual** de una ciudad desde el celular, la tablet o la computadora. El buscador usa datos de OpenWeather para mostrar la temperatura en grados Celsius (°C), un icono y una descripción del tiempo en español.

## Cómo usarlo

Escribí **San José** en el campo *Ciudad*, elegí **Costa Rica** y pulsá **Consultar Clima**. Cuando llegan los datos, aparece una tarjeta con el nombre de la localidad, las condiciones del tiempo y las temperaturas actual, máxima y mínima de esa observación. [Cómo interpreta OpenWeather estas temperaturas](https://openweathermap.org/api/current)

Podés buscar ciudades de **Argentina, Colombia, Costa Rica, España, Estados Unidos, México y Perú**. Si la búsqueda no encuentra la localidad, el formulario te invita a revisar el nombre y el país. Si falla la conexión, podés volver a intentar con los mismos datos.

## Cómo funciona

Cada búsqueda hace dos consultas. Primero, la aplicación envía la ciudad y el país a OpenWeather para obtener las coordenadas de la primera coincidencia. Después, usa esa latitud y longitud para pedir el tiempo actual. Antes de mostrar la tarjeta, valida la respuesta y convierte las temperaturas de kelvin a Celsius. [API de geocodificación](https://openweathermap.org/api/geocoding-api) · [API de tiempo actual](https://openweathermap.org/api/current)

## Tecnologías

| Tecnología | Uso en el proyecto |
| --- | --- |
| React y TypeScript | Construyen el formulario y la tarjeta de resultado, con tipos para los datos de búsqueda y del tiempo. |
| Axios | Envía las consultas HTTPS a OpenWeather y limita el tiempo de espera de cada petición. |
| Zod | Valida las coordenadas y los datos meteorológicos que devuelve la API. |
| CSS Modules | Define los estilos de cada componente. El formulario adapta sus columnas al espacio disponible y comparte con la tarjeta un fondo translúcido sobre el vídeo. |
| Vite | Sirve la aplicación durante el desarrollo y genera la versión de producción. |
| ESLint | Revisa el código con las reglas configuradas para el proyecto. |

## Ejecutar el proyecto en local

El proyecto se ha probado con Node.js 24 y pnpm 11. Para consultar datos necesitás una [clave de OpenWeather](https://home.openweathermap.org/api_keys).

1. Desde la raíz del repositorio, instalá las dependencias.

   ```sh
   pnpm install --frozen-lockfile
   ```

2. Creá un archivo `.env.local` junto a `package.json` y reemplazá el valor de ejemplo por tu clave.

   ```dotenv
   VITE_API_KEY=tu_clave_de_openweather
   ```

3. Iniciá el servidor y abrí la dirección que muestra la terminal.

   ```sh
   pnpm dev
   ```

Para revisar el código, ejecutá `pnpm lint`. Para probar la versión de producción, ejecutá `pnpm build` y luego `pnpm preview`.

**Al publicar una copia**, tené en cuenta que la aplicación consulta OpenWeather desde el navegador. Git ignora `.env.local`, pero Vite incluye el valor de `VITE_API_KEY` en el código que reciben los visitantes. Si necesitás mantener la clave privada, hacé las consultas desde un servidor que la almacene. [Variables de entorno en Vite](https://vite.dev/guide/env-and-mode)
