Bienvenue

  La version 3 inclut une gestion avancée de l’API.

Exemple avancé

```js
async function checkHealth() {
  const res = await fetch('/api/health');
  const data = await res.json();
  console.log(data.status);
}