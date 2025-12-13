const express = require("express");
const router = express.Router();

const {
    getAllExercises,
    getExerciseById,
    createExercise,
    updateExercise,
    partialUpdateExercise

} = require('../../controllers/exercises.controller');

router.get('/', getAllExercises); // Obtener todos los ejercicios
router.get('/:id', getExerciseById);
router.post('/', createExercise);
router.put('/:id', updateExercise);         // Actualizar un ejercicio completo
router.patch('/:id', partialUpdateExercise);

module.exports = router;
