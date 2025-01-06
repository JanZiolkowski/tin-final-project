var express = require('express');
var router = express.Router();

const adminController = require('../controllers/adminController')

router.get('/',adminController.showMain)
router.get('/users',adminController.showUsers)
router.get('/gifts',adminController.showGifts)
router.get('/events',adminController.showEvents)
router.get('/users/detailed',adminController.showUsers)
router.get('/gifts/detailed',adminController.showGifts)
router.get('/events/detailed',adminController.showEvents)
module.exports = router;