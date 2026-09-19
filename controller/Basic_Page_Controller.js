const Home_page =(req,res)=>{
    res.render("Home", {title:"Ecom-Home"})
}

const About_page = (req,res)=>{
    res.render("About", {title:"Ecom-About"})
}

const Contact_page = (req,res)=>{
    res.render("Contact", {title:"Ecom-Contact"})
}

const Login_page = (req,res)=>{
    res.render("Login", {title:"Ecom-Login"})
}

const Sign_up = (req,res)=>{
    res.render("Signup", {title:"Ecom-Signup"})
}

module.exports={
    Home_page,
    About_page,
    Contact_page,
    Login_page,
    Sign_up
}
