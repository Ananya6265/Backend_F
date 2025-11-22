const express = require('express')
const userController=require('../Controller/userController')
const jwtmiddleware=require('../Middleware/jwtMiddleware')
const { addMessage, getMessages, deleteMessage } = require("../Controller/messageController");



 const router=express.Router()



router.post('/register',userController.registerController)

router.post('/login',userController.loginController)


router.post("/send-message", addMessage);
router.get("/messages", getMessages);
router.delete("/messages/:id", deleteMessage);

module.exports = router;
