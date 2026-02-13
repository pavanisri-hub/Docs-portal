Bienvenido

   La versión 3 incluye un manejo avanzado de la API.

Ejemplo avanzado

   ```js
   async function checkHealth() {
    const res = await fetch('/api/health');
    const data = await res.json();
    console.log(data.status);
   }