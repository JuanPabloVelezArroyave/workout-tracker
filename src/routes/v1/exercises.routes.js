const express = require("express");
const router = express.Router();

const {
    getAllExercises,
    getExerciseById,
    createExercise

} = require('../../controllers/exercises.controller');

router.get('/', getAllExercises); // Obtener todos los ejercicios
router.get('/:id', getExerciseById);
router.post('/', createExercise);

module.exports = router;
