
const { randomUUID } = require("crypto");

// Datos en memoria (simulación)
let exercises = [
    {
        id: "d09f3bb4-35b6-4a7b-b5a1-09f01d3a28bc",
        name: "Sentadilla",
        description: "Ejercicio de fuerza para piernas",
        category: "strength",
        muscleGroup: "legs",
        createdAt: new Date().toISOString(),
    },
];

// Obtener todos los ejercicios
const getAllExercises = (req, res) => {
    try {
        const { category, muscleGroup, search, limit } = req.query;
        let result = [...exercises];

        if (category) result = result.filter(e => e.category === category.trim());
        if (muscleGroup) result = result.filter(e => e.muscleGroup === muscleGroup.trim());
        if (search) {
            const s = search.toLowerCase();
            result = result.filter(e =>
                e.name.toLowerCase().includes(s) ||
                e.description.toLowerCase().includes(s)
            );
        }
        if (limit) {
            const numLimit = parseInt(limit, 10);
            if (!isNaN(numLimit) && numLimit > 0) {
                result = result.slice(0, numLimit);
            }
        }

        return res.status(200).json({ success: true, data: result, total: result.length });
    } catch (error) {
        return res.status(500).json({ success: false, error: "Error al listar ejercicios", message: error.message });
    }
};

// Obtener ejercicio por ID
const getExerciseById = (req, res) => {
    try {
        const { id } = req.params;
        const exercise = exercises.find(e => e.id === id);

        if (!exercise) {
            return res.status(404).json({ success: false, error: "Ejercicio no encontrado" });
        }

        return res.status(200).json({ success: true, data: exercise });
    } catch (error) {
        return res.status(500).json({ success: false, error: "Error al obtener ejercicio", message: error.message });
    }
};

// Crear ejercicio
const createExercise = (req, res) => {
    try {
        const { name, description, category, muscleGroup } = req.body;
        if (!name || !description || !category || !muscleGroup) {
            return res.status(400).json({ success: false, error: "name, description, category y muscleGroup son requeridos" });
        }

        const newExercise = {
            id: randomUUID(),
            name: String(name).trim(),
            description: String(description).trim(),
            category: String(category).trim(),
            muscleGroup: String(muscleGroup).trim(),
            createdAt: new Date().toISOString(),
        };

        exercises.push(newExercise);

        return res.status(201).json({ success: true, message: "Ejercicio creado", data: newExercise });
    } catch (error) {
        return res.status(500).json({ success: false, error: "Error al crear ejercicio", message: error.message });
    }
};

module.exports = { getAllExercises, getExerciseById, createExercise };
