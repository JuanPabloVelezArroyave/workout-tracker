const express = require('express');
const router = express.Router();
//Importar rutas especificas
const usersRoutes = require('./users.routes');
const exercisesRoutes = require('./exercises.routes');
const workoutPlansRoutes = require('./workoutplans.routes');

// Configurar las rutas
router.use('/users', usersRoutes);
router.use('/exercises', exercisesRoutes);
router.use('/workoutplans', workoutPlansRoutes);

module.exports = router;