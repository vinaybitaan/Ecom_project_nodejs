const express = require(`express`)         //import/add framework for node.js in this file.
const route = express.Router()           // import/add route for expres in this file.   
const basic_control=require('./controller/Basic_Page_Controller')
const account_control=require('./controller/Account_Controller')

route.get('/',basic_control.Home_page)
route.get('/about',basic_control.About_page)
route.get('/contact',basic_control.Contact_page)
route.get('/login',account_control.Login_page)
route.get("/signup",account_control.Sign_up)


module.exports=route
