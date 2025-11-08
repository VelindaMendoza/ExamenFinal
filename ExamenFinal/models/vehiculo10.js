const db = require('../config/mysql');

const Vehiculo = {
  obtenerTodos: (callback) => db.query('SELECT * FROM vehiculo10', callback),
  crear: (data, callback) => db.query('INSERT INTO vehiculo10 SET ?', data, callback),
  actualizar: (id, data, callback) => db.query('UPDATE vehiculo10 SET ? WHERE ID_VEHICULO_10 = ?', [data, id], callback),
  eliminar: (id, callback) => db.query('DELETE FROM vehiculo10 WHERE ID_VEHICULO_10 = ?', [id], callback)
};

module.exports = Vehiculo;
