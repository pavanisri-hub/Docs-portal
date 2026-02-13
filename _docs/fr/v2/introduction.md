Bienvenue

   La version 2 présente des exemples d’utilisation de l’API.

Exemple d’API

```js
fetch('/api/health')
  .then(res => res.json())
  .then(data => console.log(data.status));
