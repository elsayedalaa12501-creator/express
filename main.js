//part 1
//question 1
// it is the loop that run the asyncronius code 
//question 2
// it is a library that convert code from javascript to c++
//question 3
//  event loop that arrangment is 1: run settimeout , setimmdiate and setinterval
//2:run fs method
// question 4
//Call Stack: Executes active synchronous functions one frame at a time (last-in, first-out).
// Event Queue: Holds ready callbacks waiting to run once the call stack is clear.
// Event Loop: Watches the stack and queues, moving queued callbacks into the call stack when their phase or microtask turn arrives.
//part 2
// question 1
// const {resolve}=require("node:path");
// const fs=require("node:fs/promises");
// const express=require("express");
// const { json } = require("body-parser");
// const app=express();
// app.use(express.json());
// app.post("/user",async(req,res,next)=>{
// try {
//     let users=await fs.readFile(resolve("./users.json"),{encoding:"utf-8"});
//     users=JSON.parse(users);
//     const {email}=req.body;
//     const check =users.find((value)=>{
//         return value.email==email;
//     });
//     if(check){
//         res.status(409).json("email is already exists");
//     }
//     else{
//     users.push(req.body);
//     await fs.writeFile(resolve("./users.json"),JSON.stringify(users),"utf-8");
//     res.status(200).json("user added successfully");}

// } catch (error) {
//     console.log(error);
//     res.status(500).json("error in server");
    
// }    
// });app.listen(3000,()=>{
//     console.log("server is running");
    
// })
//question 2
// const {resolve}=require("node:path");
// const fs=require("node:fs/promises");
// const express=require("express");
// const app=express();
// app.use(express.json());
// app.patch("/user/:id",async(req,res,next)=>{
// try {
//     let users=await fs.readFile(resolve("./users.json"),"utf-8");
//     users=JSON.parse(users);
//     const usersId=req.params.id;
//     let index_user;
//     const check=users.find((value,index)=>{
//         index_user=index;
//         return value.id==usersId;
//     })
//     if(!check){
//         res.status(400).json("user not found");
//     }
//     else{
//         const {name,age,email}=req.body;
//         if(name!=undefined){
//             users[index_user].name=name;
//         }
//         if(age!=undefined){
//             users[index_user].age=age;
//         }
//         if(email!=undefined){
//             users[index_user].email=email;
//         }
//         await fs.writeFile(resolve("./users.json"),JSON.stringify(users),"utf-8");
//         res.status(200).json("user information update successfully");
//     }
// } catch (error) {
//     console.log(error);
//     res.status(500).json("error in server");
    
// }
// });app.listen(3000,()=>{
//     console.log("server is running");
    
// })
//question 3
// const {resolve}=require("node:path");
// const fs=require("node:fs/promises");
// const express=require("express");
// const app=express();
// app.use(express.json());
// app.delete(["/user","/user/:id"],async(req,res,next)=>{
// try {
//     let users=await fs.readFile(resolve("./users.json"),"utf-8");
//     users=JSON.parse(users);
//     const{id}=req.body;
//     let usersId;
//     if(id!=undefined){
//        usersId=id;
//     }else{
//         usersId=req.params.id;
//     }    
//     let index_user;
//     const check=users.find((value,index)=>{
//         index_user=index;
//         return value.id==usersId;
//     })
//     if(!check){
//         res.status(400).json("user not found");}
//         else{
//             users.splice(index_user,1);
//             await fs.writeFile(resolve("./users.json"),JSON.stringify(users),"utf-8");
//             res.status(200).json("user deleted successfully");
//         }
    
//     }
//         catch(error){
//         console.log(error);
//         res.status(500).json("error in server");        
//         }
    // });app.listen(3000,()=>{
    //     console.log("server is running");
        
    // })
//question 4
// const {resolve}=require("node:path");
// const fs=require("node:fs/promises");
// const express=require("express");
// const app=express();
// app.use(express.json());
// app.get("/user/getByName",async(req,res,next)=>{
//     try {
//     let users=await fs.readFile(resolve("./users.json"),"utf-8");
//     users=JSON.parse(users);
//     const name=req.query.name;
//     let index_user;
//     const check=users.find((value,index)=>{
//         index_user=index;
//         return value.name==name;
//     })
//     if(!check){
//         res.status(409).json("user not found");
//     }
//     else{
//         const user=users[index_user];
//         res.status(200).json({user});
//     }

//     } catch (error) {
//         console.log(error);
//         res.status(500).json("error in server");
        
//     }
// });app.listen(3000,()=>{
//     console.log("server is running");
    
// })
//question 5
// const {resolve}=require("node:path");
// const fs=require("node:fs/promises");
// const express=require("express");
// const { error } = require("node:console");
// const app=express();
// app.get("/user",async(req,res,next)=>{
// try {
//     let users=await fs.readFile(resolve("./users.json"),"utf-8");
//     users=JSON.parse(users);    
//     res.status(200).json(users);
// } catch (error) {
//     console.log(error);    
//     res.status(500).json("error in server");
// }    
// });app.listen(3000,()=>{
//     console.log("server is running");
    
// })
//question 6
// const {resolve}=require("node:path");
// const fs=require("node:fs/promises");
// const express=require("express");
// const app=express();
// app.use(express.json());
// app.get("/user/filter",async(req,res,next)=>{
// try {
//      let users=await fs.readFile(resolve("./users.json"));
//      users=JSON.parse(users);
//      const age=req.query.minAge;
//      const user_age= users.filter((value)=>{
//         return value.age>=age;
//      });
//      res.status(200).json(user_age);
// } catch (error) {
//     console.log(error);    
//     res.status(500).json("error in server");
// }});app.listen(3000,()=>{
//     console.log("server is running");
    
// })
//question 7
// const {resolve}=require("node:path");
// const fs=require("node:fs/promises");
// const express=require("express");
// const app=express();
// app.use(express.json());
// app.get("/user/:id",async(req,res,next)=>{
// try {
//     let users=await fs.readFile(resolve("./users.json"),"utf-8");
//     users=JSON.parse(users);
//     const usersId=req.params.id;
//     let index_user;
//     const check=users.find((value,index)=>{
//         index_user=index;
//         return value.id==usersId;
//     })
//     if(!check){
//         res.status(400).json("user not found");
//     }
//     else{      
        
//         res.status(200).json(users[index_user]);
//     }
// } catch (error) {
//     console.log(error);
//     res.status(500).json("error in server");
    
// }
// });app.listen(3000,()=>{
//     console.log("server is running");
    
// })
