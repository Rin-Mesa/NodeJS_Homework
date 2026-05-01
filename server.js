import app, { PORT, HOST } from './app.js';

app.listen(PORT, HOST, () => {
  console.log(`http://${HOST}:${PORT}`);
});