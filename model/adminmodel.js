const db=require("../config/db")

const check_admin=(admindata,callback)=>{                             // admindata: the object containing the admin's email and password. callback: the function that receives the result of the database query.
    const sql=`select * from admin where email = '${admindata.email}' and password='${admindata.password}'` 
    db.query(sql,callback)                                         // This sends the SQL query to MySQL.   Once the database responds, the callback is called with the error and query result.
}

module.exports={
    check_admin
}