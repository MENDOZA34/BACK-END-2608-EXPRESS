const express=require('express');
const router =express.Router();
const controller=require('../controllers/main.contoller');
router.get('/',controller.index);
module.exports=router;