const express = require('express');
const router = express.Router();
const authController = require('../controllers/auth.controller');
const auth = require('../middlewares/auth.middleware');

router.post('/register', authController.register);
router.post('/login', authController.login);
router.get('/me', auth, authController.getProfile);

// Ruta protegida de prueba
router.get('/profile', auth, async (req, res) => {
    // Si llega aquí, es que el token era válido
    res.json({ 
        message: 'Bienvenido a la aplicación', 
        userData: req.user // Aquí veremos lo que había dentro del token
    });
});

module.exports = router;