const productmodel=require('../model/productmodel')

const Addproduct=(req,res)=>{
    if (!req.session.adminemail) {
        res.render('Admin', {title:'Admin-Cpanel', message:'Login First......'})
    } else {
        if (req.method=='GET') {
            res.render('Add_Product', {title:'Add Product'})
        } else {
            const productdata={
                 name:req.body.pname,
                 ptype:req.body.ptype,
                 price:req.body.pprice,
                 stock:req.body.pstock,
                 discount:req.body.pdiscount,
                 photo:req.file && req.file.filename,
                 description:req.body.pdescription
            }
            productmodel.addproducts(productdata,(err)=>{
                if (err) {
                    console.error('Product insert failed:', err)
                    res.status(500).render('Add_Product', {
                        title:'Add Product',
                        message:'Unable to add product.'
                    })
                } else {
                    res.render('Add_Product', {title:'Add Product', message:'Product Added Successfully.'})
                }
            })
        }
    }
}

const manage_product=(req,res)=>{                                       
    if (!req.session.adminemail) {
        res.render('Admin',{title:"Admi-Cpanel", message:"First Login...."})
    } else {
        productmodel.view_product((err,result)=>{                           //  //If the admin is logged in, the controller calls the model's view_product() function. err: Contains an error if the query fails. result: Contains the product records returned by MySQL if the query succeeds.
            if (err) {
                res.render(err)
            } else {
                res.render('Manage_Product',{title:"Manage-Product",record:result})    //record: The array of products retrieved/show from MySQL.
            }
        })
    }
}

const delete_product=(req,res)=>{
        if (!req.session.adminemail) {
        res.render('Admin',{title:"Admi-Cpanel", message:"First Login...."})
    } else {
        const pid=req.params.id                                 //req.params contains route parameters from the URL. For example, if the browser requests: /delete_product/5
        productmodel.delproduct(pid,(err)=>{                     // Here, the controller calls the delproduct() function from the product model. pid(argument): The ID of the product to delete.
            if (err) {
                res.render(err)
            } else {
                res.redirect('/manage_product')                   //The browser then loads the Manage Product page again, where the deleted product should no longer appear.
            }
        })
    }
}

module.exports={
    Addproduct,
    manage_product,
    delete_product
}