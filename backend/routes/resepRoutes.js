const express = require('express');
const router = express.Router();
const resepController = require('../controllers/resepController');
const validateResep = require('../middlewares/validateResep');

// RESTful API Endpoints
router.get('/resepUMKM', resepController.getAllResep);
router.get('/resepUMKM/:id', resepController.getResepById);
router.post('/resepUMKM', validateResep, resepController.createResep);
router.delete('/resepUMKM/:id', resepController.deleteResep);

module.exports = router;