const db=require("../config/db")

const addproducts=(productdata,callback)=>{
const sql=`INSERT INTO product
    (name, type, price, no_stock, discount, photo, description)values('${productdata.name}','${productdata.ptype}','${productdata.pprice}','${productdata.stock}','${productdata.discount}','${productdata.photo}','${productdata.description}')`
db.query(sql,callback)
}

const view_product=(callback)=>{                                //view_product: A function that retrieves products from the database. callback: A function that receives the result or error after the database query finishes.
    const sql ="select * from product"
    db.query(sql,callback)
}

const delproduct=(pid,callback)=>{                            //pid means product ID. It tells the model which product should be deleted. For example, if the admin clicks Delete on product ID 5, then pid will be 5.
    const sql=`delete from product where id='${pid}'`          // delete product where id = 5 it is according to there product which you can delete.
    db.query(sql,callback)
}

module.exports={
    addproducts,
    view_product,
    delproduct
}
