const express = require('express');
const router = express.Router();
const authController = require('../controllers/auth.controller');
const auth = require('../middlewares/auth.middleware'); // NUEVO: Importar middleware

router.post('/register', authController.register);
router.post('/login', authController.login);
router.get('/me', auth, authController.getProfile);

// NUEVO: Ruta protegida de prueba
// Fíjate que 'auth' va en medio. Es el portero antes de llegar a la función.
router.get('/profile', auth, async (req, res) => {
    // Si llega aquí, es que el token era válido
    res.json({ 
        message: '¡Bienvenido a la zona VIP!', 
        userData: req.user // Aquí veremos lo que había dentro del token
    });
});

module.exports = router;