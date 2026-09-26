const express = require(`express`)         //import/add framework for node.js in this file.
const route = express.Router()     // import/add route for expres in this file.   

const multer=require('multer')  //for image upload
const path = require('path')

const storage=multer.diskStorage({                                //diskStorage() tells Multer to save uploaded files on your computer's disk, rather than keeping them only in memory.
    destination:function(req,file,cb){                            //destination: where to save the uploaded file. req: The incoming request from the browser, including form data. file: Information about the uploaded file. cb: Callback function used to tell Multer the result and destination.
        cb(null,'product_photo/');                                //null: no error occurred. 'product_photo/': save the image inside this folder.
    },
    filename:function(req,file,cb){                               //filename: what name to give the uploaded file.
        const uniquename=Date.now()+ '-' + file.originalname;      // file.originalname is the original name of the image selected by the user. Date.now() returns the current time in milliseconds.
        cb(null,uniquename)                                         // cb(null, uniquename) tells Multer to save the file using this new name.
    }
})

const upload=multer({                      //Here, you create a Multer instance and assign your storage configuration to it.
    storage:storage
})

const basic_control=require('./controller/Basic_Page_Controller')
const account_control=require('./controller/Account_Controller')
const admin_control=require('./controller/Admin_Controller')
const product_control=require('./controller/Product_Controller')



            // User routes
route.get('/',basic_control.Home_page)
route.get('/about',basic_control.About_page)
route.get('/contact',basic_control.Contact_page)
route.use('/login',account_control.Login_page)
route.use("/signup",account_control.Sign_up)
route.use("/dashboard",account_control.dashboard)
route.get('/customer_logout',account_control.Sign_out)

                    //    Admin routes
route.use('/admin',admin_control.admin_login_check)                       //route.use() attaches middleware to the /admin path. Your controller then checks req.method to decide whether to render the login page or process a submitted form.
route.get('/admin_dash',admin_control.admin_dashboard)                      //When the browser visits /admin_dash, Express calls admin_dashboard(). That controller checks the session and either renders the dashboard or sends the user back to the login page.
route.get('/admin_logout',admin_control.admin_logout)                       //logout from the admin dashboard and render on /admin_logout url.

            //   product routes
route.use('/add_product',upload.single('pphoto'),product_control.Addproduct)  //upload is the Multer instance you created using multer({ storage: storage }).  .single() tells Multer to accept just one uploaded file. "pphoto" must match the name attribute of your file input in the EJS form.
route.use('/manage_product',product_control.manage_product)                     //open the manage_product page where the prpducts are shown.
route.use('/delete_product/:id',product_control.delete_product)                 ///delete_product/: The URL prefix for deleting products for ex- /delete_product/1. :id: A route parameter that captures the product ID. product_control.delete_product: The controller function that handles the request.

module.exports=route
