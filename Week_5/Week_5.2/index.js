const express=require("express");

const app=express();

let reqcount=0;

function countmiddleware(req,res,next){
    reqcount=reqcount+1;
    console.log("reqcount is ="+ reqcount);
    //to stop the res send res.json and stop next()
    // res.json({
    //     message:"i ended up res early",
    // })
    
    next();
}

app.use(countmiddleware); 

//app.get("/sum", countmiddleware, function (req,res){ // is i dont use app.use()
app.get("/sum",  function (req,res){
    const a=parseInt(req.query.a);
    const b=parseInt(req.query.b);

    res.json({
        ans:a+b,
    })
    
});

app.listen(3000);