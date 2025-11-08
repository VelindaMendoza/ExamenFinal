const Vehiculo = require('../models/vehiculo10');

exports.listar = (req, res) => {
  Vehiculo.obtenerTodos((err, resultados) => {
    if (err) return res.status(500).send('Error BD');
    res.render('show10', { vehiculos: resultados });
  });
};

exports.mostrarFormulario = (req, res) => res.render('index10');

exports.guardar = (req, res) => {
  const nuevoVehiculo = {
    MARCA_10: req.body.MARCA_10,
    MODELO_10: req.body.MODELO_10,
    PRECIO_10: req.body.PRECIO_10,
    CANTIDAD_10: req.body.CANTIDAD_10
  };
  Vehiculo.crear(nuevoVehiculo, (err) => {
    if (err) return res.status(500).send('Error al guardar');
    res.redirect('/');
  });
};

exports.actualizar = (req, res) => {
  const id = req.body.ID_VEHICULO_10;
  const datos = {
    MARCA_10: req.body.MARCA_10,
    MODELO_10: req.body.MODELO_10,
    PRECIO_10: req.body.PRECIO_10,
    CANTIDAD_10: req.body.CANTIDAD_10
  };
  Vehiculo.actualizar(id, datos, (err) => {
    if (err) return res.status(500).send('Error al actualizar');
    res.redirect('/');
  });
};

exports.eliminar = (req, res) => {
  const id = req.body.ID_VEHICULO_10;
  Vehiculo.eliminar(id, (err) => {
    if (err) return res.status(500).send('Error al eliminar');
    res.redirect('/');
  });
};
