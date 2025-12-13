const express = require('express');
const router = express.Router();

// Importar rutas específicas
const usersRoutes = require('./users.routes');
const exercisesRoutes = require('./exercises.routes');



//AQUÍ SE MONTAN LAS RUTAS (ESTO ES LO QUE TE FALTABA)
router.use('/users', usersRoutes);
router.use('/exercises', exercisesRoutes);



module.exports = router;

