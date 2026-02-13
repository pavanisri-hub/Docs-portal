Welcome (Version 2)

    This version introduces API usage examples.

API Example

```js
fetch('/api/health')
  .then(res => res.json())
  .then(data => console.log(data.status));
