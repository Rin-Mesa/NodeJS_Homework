import app from './app.js';

const HOST = "localhost";
const PORT = 3000;

app.listen(PORT, HOST, () => {
    console.log(`Server running at http://${HOST}:${PORT}`);
});