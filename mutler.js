const express=require('express');
const app=express();
const PORT=3000;
const path=require('path');
const multer=require('multer');
app.use(express.urlencoded({extended:true}));
app.get('/',(req,res)=>{
    res.sendFile(path.join(__dirname,'public','index.html'));
});
// set storage engine
const storage=multer.diskStorage({
    destination:'./public/uploads/',
    filename:function(req,file,cb){
        cb(null,file.fieldname+'-'+Date.now()+path.extname(file.originalname));
    }
});
const upload=multer({
    storage:storage,
}).array('myImage',4);
app.post('/submit',(req,res)=>{
    upload(req,res,(err)=>{
        if(err){
            console.log('Error occured');
            res.redirect('/');
        }
        const{username,email,contact}=req.body;
        console.log(req.body);
        console.log(req.files);
        res.send('Form submitted');
    })
});
app.listen(PORT,()=>{
    console.log(`Server running on PORT:${PORT}`);
});