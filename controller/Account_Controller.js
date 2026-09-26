const signup=require('../model/usermodel')

const Login_page = (req,res)=>{
    if(req.method=='GET'){
    res.render("Login", {title:"Ecom-Login"})
}else{
         const data={
            email:req.body.email,               //Gets the email and password entered by the user.
            password:req.body.password
        }
        signup.check_user(data,(err,result)=>{           //Check user in database,  Calls your check_user() function from usermodel.js.   data → email + password. callback → handles the database result
            if (err) {
                console.log(err)                         //If MySQL has an error, show an error message on the login page and render login page again.
                return res.render('Login',{title:'Login',message:'Database error. Please try again later.'})
            } else {
                if (result.length==0){                    //result.length == 0 means no matching user was found.
                    return res.render('Login',{title:'Login',message:'Invalid Login Credentials'})        // print Invalid Login Credentials, and render login page again.
                }else{                                           // In case of login successfull.
                    req.session.useremail=data.email           //Save the user's email in the session.
                    return res.redirect('/dashboard')             // Send the user to the dashboard. open dashboard page.
                }
            }
        })
    }  
}

const Sign_up = (req,res)=>{
    if(req.method=='GET'){
    res.render("Signup", {title:"Ecom-Signup"})
}else{
       const userdata={
        name:req.body.name,
        email:req.body.email,
        password:req.body.password,
        mobile:req.body.mobile,
        gender:req.body.gender,
         state:req.body.state,
        address:req.body.address
       
       }

       signup.create_user(userdata,(err)=>{               //Here we are calling the create_user() function that is in usemodel.js file.    We use the userdata parameter to pass the user's signup information from the controller to the create_user() function.
        if(err){
            console.log(err)
        }else{
            res.render('signup',{title:"Newuser",message:userdata.name + 'Account Created successfully'})
        }
       })
}}

const dashboard=(req,res)=>{                                       // Check if user is logged in
   if (!req.session || !req.session.useremail) {                 //Checks whether a login session exists.
    return res.render('Login',{title:'Login',message:'Login First....'})         //If there is no session: User is sent back to the Login page.
   } else {
    return res.render('Customer_Dashboard',{title:"Dashboard"})                    // render/open the customer dashboard. 
   }
}

const Sign_out=(req,res)=>{
    req.session.destroy()                //Deletes the user's login session.
    res.render('Login',{title:'Login',message:'Logout Successfully'})     //Displays/open the Login page with the message: Logout successfully.
}

module.exports={
    Login_page,
    Sign_up,
    dashboard,
    Sign_out
}
