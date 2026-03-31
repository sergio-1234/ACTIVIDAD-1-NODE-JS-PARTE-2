import http from 'http';
import { router } from './router.js'; // Importamos el router

const port = 3000;

const server = http.createServer((request, response) => {
    router(request, response); // ¡Ahora el router decide!
});

server.listen(port, () => {
    console.log(`Servidor corriendo en el puerto ${port}`);
});