const express = require('express');
const router = express.Router();
const vehCtrl = require('../controllers/vehiculo10.controller');

router.get('/', vehCtrl.listar);
router.get('/index10', vehCtrl.mostrarFormulario);
router.post('/guardar', vehCtrl.guardar);
router.post('/actualizar', vehCtrl.actualizar);
router.post('/eliminar', vehCtrl.eliminar);

module.exports = router;
