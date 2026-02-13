Bienvenido

   La versión 2 introduce ejemplos de uso de la API.

Ejemplo de API

   ```js
   fetch('/api/health')
  .then(res => res.json())
  .then(data => console.log(data.status));
