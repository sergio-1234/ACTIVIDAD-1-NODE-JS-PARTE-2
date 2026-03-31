import { parser } from './parser.js';

// --- ESTADO GLOBAL ---
let productos = []; // Aquí se guardarán los productos mientras el servidor esté encendido

export const home = (request, response) => {
    response.writeHead(200, { "Content-Type": "application/json" });
    response.write(JSON.stringify({ message: "Bienvenido a la tienda" }));
    response.end();
};

export const products = async (request, response) => {
    // 1. Si el método es GET: Devolvemos la lista actual
    if (request.method === "GET") {
        response.writeHead(200, { "Content-Type": "application/json" });
        response.write(JSON.stringify({ 
            total: productos.length,
            data: productos 
        }));
        return response.end();
    }

    // 2. Si el método es POST: Añadimos un producto al array
    if (request.method === "POST") {
        const nuevoProducto = await parser(request);
        
        // Añadimos al array global
        productos.push(nuevoProducto);

        response.writeHead(201, { "Content-Type": "application/json" }); // 201 = Created
        response.write(JSON.stringify({ 
            message: "Producto añadido con éxito",
            productoCargado: nuevoProducto
        }));
        return response.end();
    }

    // 3. Error 405: Si intentan usar DELETE, PUT, etc., y no los hemos programado
    response.writeHead(405, { "Content-Type": "application/json" });
    response.write(JSON.stringify({ 
        error: 405, 
        message: `El método ${request.method} no está permitido en esta ruta.` 
    }));
    response.end();
};