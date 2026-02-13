Willkommen

   Version 3 enthält eine erweiterte API-Verarbeitung.

Erweitertes Beispiel

```js
async function checkHealth() {
  const res = await fetch('/api/health');
  const data = await res.json();
  console.log(data.status);
}
