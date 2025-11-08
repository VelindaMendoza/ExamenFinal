const mysql = require('mysql2');

const conexion = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',  
  database: 'vehiculosDB'
});

conexion.connect(err => {
  if (err) {
    console.error('Error conexión BD:', err);
    return;
  }
  console.log('Conectado a MySQL');
});

module.exports = conexion;
