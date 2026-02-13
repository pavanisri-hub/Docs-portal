Willkommen
 
   Version 2 enthält Beispiele zur Nutzung der API.

API-Beispiel

```js
fetch('/api/health')
  .then(res => res.json())
  .then(data => console.log(data.status));
