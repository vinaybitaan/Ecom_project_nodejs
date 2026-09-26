const Home_page =(req,res)=>{
    res.render("Home", {title:"Ecom-Home"})
}

const About_page = (req,res)=>{
    res.render("About", {title:"Ecom-About"})
}

const Contact_page = (req,res)=>{
    res.render("Contact", {title:"Ecom-Contact"})
}

module.exports={
    Home_page,
    About_page,
    Contact_page,
}
