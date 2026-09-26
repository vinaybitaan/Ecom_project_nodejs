
const admin=require('../model/adminmodel')

const admin_login_check=(req,res)=>{
if(req.method=='GET'){
    res.render('Admin',{title:"Admin-Cpanel"})
}else{
    const data={
        email:req.body.email,
        password:req.body.password
    }

    admin.check_admin(data,(err,result)=>{                          //data — the email and password entered by the admin. callback — a function that runs after the database query completes.  err: an error, if the database query fails. result: the rows returned by the database.
        if (err) {
            res.render(err)
        } if(result.length==0) {                                       //If the query succeeds but returns zero rows, result.length == 0 is true. The server displays the login page again with the message "Invalid Login Details".
            res.render('Admin', {title:"Admin C-panel", message:'Invalid Login Details'})
        }else{
             req.session.adminemail=data.email                        //req.session.adminemail = data.email saves the admin's email in the session.  A session allows the server to recognize the user across multiple requests. The browser typically keeps a session ID in a cookie, while the session data is stored server-side.
             res.redirect('/admin_dash')                                //res.redirect('/admin_dash') sends the browser to the dashboard route.
        }
    })
}
}

const admin_dashboard=(req,res)=>{                                     // req.session.adminemail checks whether the session has an adminemail value. If there is no value, the user is sent back to the login page with the message "Login First..." If there is a value, the server renders Admin_Dashboard.ejs.
if (!req.session.adminemail) {
    res.render('Admin', {title:"Admin-Cpanel", message:'Login First...'})
} else {
    res.render('Admin_Dashboard', {title:'Admin-Dashboard'})
}
}

const admin_logout=(req,res)=>{
    req.session.destroy()                                // delete session and logout admin and again open admin login page.
    res.render('Admin',{title:'Admin-Cpanel', message:'Logout Successfully'})
}

module.exports={
    admin_login_check,
    admin_dashboard,
    admin_logout
}