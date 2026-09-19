const Login_page = (req,res)=>{
    if(req.method=='GET'){
    res.render("Login", {title:"Ecom-Login"})
}else{

}}

const Sign_up = (req,res)=>{
    if(req.method=='GET'){
    res.render("Signup", {title:"Ecom-Signup"})
}else{

}}

const dashboard=(req,res)=>{
    if (req.method=='GET') {
        res.render('Signup',{title:'Dashboard'})
    } else {
        
    }
}

module.exports={
    Login_page,
    Sign_up,
    dashboard,
}
