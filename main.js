const main =require(`express`)                  //framework for node.js
const body_parser=require('body-parser')   
const session=   require('express-session')
const myapp=main()                    // creating express app
const route=require(`./route`)             // importing route.js file
const port=2026
myapp.set(`view engine`, `ejs`)   // find views folder and render ejs file

myapp.use(body_parser.urlencoded({extended:true}))   // to get the values from the form input.

myapp.use(session({
    secret:"useremail",
    resave:false,
    saveUninitialized:false,
    cookie: { secure: false }
}))

myapp.use(session({
    secret:"adminemail",
    resave:false,
    saveUninitialized:false,
    cookie: { secure: false }
}))

myapp.use("/static", main.static('static'))            // requeting static folder for css,js and images.

myapp.use("/product_photo", main.static('product_photo'))      //requesting product_photo folder.

myapp.use(`/`, route)         //requesting route.js file for routing.


myapp.listen(port, () => {
    console.log(`Ecommerce Project By Vinay sep 2026, click Here http://localhost:${port}`)
})

