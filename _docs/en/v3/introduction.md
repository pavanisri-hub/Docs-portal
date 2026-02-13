Welcome

Version 3 includes advanced API handling.

Advanced Example

```js
async function checkHealth() {
  const res = await fetch('/api/health');
  const data = await res.json();
  console.log(data.status);
}
