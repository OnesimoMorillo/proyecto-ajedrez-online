const jwt = require('jsonwebtoken');

module.exports = function(req, res, next) {
    // 1. Leer el token del header (la etiqueta del paquete)
    // Esperamos que venga como: "x-auth-token: <token>" o "Authorization: Bearer <token>"
    // Usaremos 'x-auth-token' por simplicidad ahora, o Authorization
    const token = req.header('x-auth-token');

    // 2. Si no hay token, no entra
    if (!token) {
        return res.status(401).json({ message: 'Acceso denegado. No hay token.' });
    }

    // 3. Validar el token
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        
        // ¡ÉXITO! Añadimos la info del usuario a la petición
        // Así, en el siguiente paso (el controlador), sabremos quién es 'req.user'
        req.user = decoded; 
        
        next(); // Dejar pasar al siguiente paso
    } catch (error) {
        res.status(401).json({ message: 'Token no válido.' });
    }
};