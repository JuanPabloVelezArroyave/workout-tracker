const express = require("express");
const router = express.Router();

const {
    getAllExercises,
    getExerciseById
} = require('../../controllers/exercises.controller');

router.get('/', getAllExercises); // Obtener todos los ejercicios
router.get('/:id', getExerciseById);

module.exports = router;
