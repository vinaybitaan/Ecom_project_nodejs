const { name } = require("ejs")
const db=require("../config/db")

const create_user=(userdata,callback)=>{             //userdata → user's information from that variable userdata made in AccountController.js file. callback → function that runs after the database query finishes
    const sql=`insert into newuser(name,email,password,mobile,gender,state,address)values('${userdata.name}','${userdata.email}','${userdata.password}','${userdata.mobile}','${userdata.gender}','${userdata.state}','${userdata.address}')`         //"Take the information from userdata and insert it into the newuser table."
    db.query(sql,callback)                            //Sends the SQL query to MySQL.
}

const check_user=(userdata,callback)=>{               // userdata → contains login information (email and password). callback → runs after the database query finishes.                    
    const sql = `select * from newuser where email = '${userdata.email}' and password='${userdata.password}'`     //"Find a user in the newuser table whose email AND password match the information entered."
    db.query(sql,callback)                           //Sends the SQL query to MySQL and then calls the callback with the result.
}

module.exports={
    create_user,
    check_user
}



