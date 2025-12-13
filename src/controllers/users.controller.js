
// Estado en memoria (simulación de base de datos)
const users = [
  {
    id: 'b42f53fa-7b30-4b91-8d36-dc1c6ef27611',
    name: 'Carlos Navia',
    email: 'carlos@example.com',
    role: 'admin',
    createdAt: '2025-09-12T12:00:00Z'
  },
  {
    id: 'a12f53fa-7b30-4b91-8d36-dc1c6ef27622',
    name: 'Ana Torres',
    email: 'ana@example.com',
    role: 'user',
    createdAt: '2025-09-13T12:00:00Z'
  }
];

// ✅ Controlador: Obtener todos los usuarios con filtros opcionales
const getAllUsers = (req, res) => {
  try {
    const { role, search } = req.query;

    let result = [...users]; // Clonamos para evitar mutaciones

    if (role) {
      result = result.filter(u => u.role === role);
    }

    if (search) {
      const searchLower = search.toLowerCase();
      result = result.filter(u => u.name.toLowerCase().includes(searchLower));
    }

    return res.status(200).json({
      success: true,
      data: result,
      total: result.length
    });
  } catch (error) {
    console.error('Error en getAllUsers:', error);
    return res.status(500).json({
      success: false,
      error: 'Error al obtener usuarios',
      message: error.message
    });
  }
};

// ✅ Controlador: Obtener usuario por ID
const getUserById = (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({
        success: false,
        error: 'ID es requerido'
      });
    }

    const user = users.find(u => u.id === id);

    if (!user) {
      return res.status(404).json({
        success: false,
        error: 'Usuario no encontrado'
      });
    }

    return res.status(200).json({
      success: true,
      data: user
    });
  } catch (error) {
    console.error('Error en getUserById:', error);
    return res.status(500).json({
      success: false,
      error: 'Error al obtener usuario',
      message: error.message
    });
  }
};

module.exports = {
  getAllUsers,
  getUserById
};
