const express = require('express');
const router = express.Router();

/* ===== Datos fake ===== */
let paneles = [
  { 
    id: 1,
    turno: '2A', 
    mazMin: 33, 
    mazTurno: 31.171, 
    velocidad: 145, 
    disponibilidad: 86, 
    personas: 2,
    minutos: [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,0,0,0,0,1,1,1,1,1,1,1,1,1,1,null,null,null,null]
  },
  { 
    id: 2,
    turno: '1A', 
    mazMin: 45, 
    mazTurno: 25.493, 
    velocidad: 224, 
    disponibilidad: 87, 
    personas: 2,
    minutos: [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,0,0,0,0,1,1,1,1,1,1,1,1,1,1,null,null,null,null]
  },
  { 
    id: 3,
    turno: '2B', 
    mazMin: 38, 
    mazTurno: 26.016, 
    velocidad: 190, 
    disponibilidad: 88, 
    personas: 1,
    minutos: [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,0,0,0,0,1,1,1,1,1,1,1,1,1,1,null,null,null,null]
  },
  { 
    id: 4,
    turno: '1B', 
    mazMin: 0,  
    mazTurno: 0, 
    velocidad: 239, 
    disponibilidad: 0, 
    personas: 2,
    minutos: [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,null,null,null,null]
  }
];

/* Método Get que solo necesita / porque ya se le asignó el prefijo en app.js */
router.get('/', (req, res) => {
  res.json(paneles);
}); 

module.exports = router; /* Exporta el router para poder usarlo en otros archivos (como app.js) */