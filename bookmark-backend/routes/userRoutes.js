const express = require('express');
const userController = require('../controllers/userController');
const router = express.Router();

router.post('/add-user',userController.addUserEntries);
// router.get('/',busController.getBusEntries);
router.get('/get-user',userController.getUserEntries);
router.get('/get-user/:id',userController.getUserEntriesById);
router.put('/update-user/:id',userController.updateUserEntriess);
router.delete('/delete-user/:id',userController.deleteUserEntries);


module.exports = router;