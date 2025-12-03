const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Función para registrar un nuevo usuario
exports.register = async (req, res) => {
    try {
        // 1. Obtener datos del cuerpo de la petición (lo que envía el usuario)
        const { username, email, password } = req.body;

        // 2. Validar si el usuario o email ya existen
        // (Sequelize lanzaría error, pero es mejor verificar antes para dar un mensaje claro)
        const existingUser = await User.findOne({ where: { email } });
        if (existingUser) {
            return res.status(400).json({ message: 'El correo electrónico ya está en uso' });
        }
        
        const existingUsername = await User.findOne({ where: { username } });
        if (existingUsername) {
            return res.status(400).json({ message: 'El nombre de usuario ya está en uso' });
        }

        // 3. Encriptar la contraseña (Hashing)
        // El '10' es el costo de procesamiento (salt rounds). Más alto = más seguro pero más lento.
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // 4. Crear el usuario en la Base de Datos
        const newUser = await User.create({
            username,
            email,
            password: hashedPassword // ¡Guardamos el hash, no la contraseña real!
        });

        // 5. Generar Token JWT (El "carnet de identidad" digital)
        // Esto servirá para que el usuario no tenga que loguearse a cada rato
        const token = jwt.sign(
            { id: newUser.id, username: newUser.username },
            process.env.JWT_SECRET,
            { expiresIn: '24h' } // El token expira en 24 horas
        );

        // 6. Responder al cliente
        res.status(201).json({
            message: 'Usuario registrado exitosamente',
            user: {
                id: newUser.id,
                username: newUser.username,
                email: newUser.email
            },
            token // Enviamos el token para que el frontend lo guarde
        });

    } catch (error) {
        console.error('Error en registro:', error);
        res.status(500).json({ message: 'Error en el servidor al registrar usuario' });
    }
};


// Función para iniciar sesión
exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // 1. Buscar el usuario por email
        const user = await User.findOne({ where: { email } });
        if (!user) {
            return res.status(400).json({ message: 'Credenciales inválidas (Usuario no encontrado)' });
        }

        // 2. Verificar la contraseña
        // Comparamos la contraseña plana (password) con el hash guardado (user.password)
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: 'Credenciales inválidas (Contraseña incorrecta)' });
        }

        // 3. Generar Token JWT (Igual que en registro)
        const token = jwt.sign(
            { id: user.id, username: user.username },
            process.env.JWT_SECRET,
            { expiresIn: '24h' }
        );

        // 4. Responder
        res.json({
            message: 'Inicio de sesión exitoso',
            user: {
                id: user.id,
                username: user.username,
                email: user.email,
                wins: user.wins // Enviamos también sus estadísticas
            },
            token
        });

    } catch (error) {
        console.error('Error en login:', error);
        res.status(500).json({ message: 'Error en el servidor al iniciar sesión' });
    }
};

exports.getProfile = async (req, res) => {
    try {
        // req.user.id viene del middleware de autenticación
        const user = await User.findByPk(req.user.id, {
            attributes: ['id', 'username', 'email', 'gamesPlayed', 'gamesWon', 'createdAt'] // No devolvemos el password
        });

        if (!user) {
            return res.status(404).json({ message: 'Usuario no encontrado' });
        }

        res.json(user);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error al obtener perfil' });
    }
};