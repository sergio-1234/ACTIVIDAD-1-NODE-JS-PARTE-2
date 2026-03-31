// parser.js
export const parser = (request) => {
    return new Promise((resolve, reject) => {
        let body = "";
        request.on("data", (chunk) => {
            body += chunk.toString();
        });
        request.on("end", () => {
            try {
                // Intentamos convertir el texto a JSON, si falla devolvemos el texto plano
                resolve(body ? JSON.parse(body) : {});
            } catch (error) {
                resolve(body); 
            }
        });
        request.on("error", (err) => reject(err));
    });
};