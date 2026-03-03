/* Importar express para crear el servidor y CORS para permitir peticiones desde Vue (otro puerto) */
const express = require('express');
const cors = require('cors');

const panelesRoutes = require('./routes/paneles.routes');   /* Importa las rutas de paneles para usarlas en la aplicación. */

/* Crea la aplicación servidor */
const app = express();

app.use(cors());
app.use(express.json());    /* “Cuando llegue JSON en una petición, conviértelo automáticamente a objeto JS en req.body” */

/* "Indice" */
app.use('/api/v0/app-name/paneles', panelesRoutes);   /* "Peticiones que empiecen con /api/v0/app-name/paneles, consultar en panelesRoutes" */

/* Arranca el servidor en el puerto 3000 */
app.listen(3000, () => {
    console.log('Servidor corriendo en http://localhost:3000');
});