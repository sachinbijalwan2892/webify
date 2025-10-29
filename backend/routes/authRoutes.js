const { signupValidation, loginValidation } = require('../middleware/authValidation');
const {login,signup}=require('../controllers/authController')
const router=require('express').Router();

router.post('/login',loginValidation, login);

router.post('/signup', signupValidation, signup);
module.exports=router