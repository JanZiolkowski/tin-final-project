var express = require('express');
var router = express.Router();

const adminController = require('../controllers/adminController')

router.get('/',adminController.showMain)
router.get('/users',adminController.showUsers)
router.get('/gifts',adminController.showGifts)
router.get('/events',adminController.showEvents)
/*outer.get('/users/add',adminController.showUsers)
router.get('/gifts/add',adminController.showGifts)
router.get('/events/add',adminController.showEvents)
router.get('/users/edit',adminController.showUsers)
router.get('/gifts/edit',adminController.showGifts)
router.get('/events/edit',adminController.showEvents)*/
router.get('/users/delete',adminController.showDeleteViewUser)
router.get('/gifts/delete',adminController.showGifts)
router.get('/events/delete',adminController.showEvents)
router.get('/users/detailed',adminController.showUsersDetailed)
router.get('/gifts/detailed',adminController.showGiftsDetailed)
router.get('/events/detailed',adminController.showEventsDetailed)

module.exports = router;