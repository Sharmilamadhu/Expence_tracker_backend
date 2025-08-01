const express=require('express');
const mongoose=require('mongoose');
const cors=require('cors')  
const app=express();

const PORT=4000;
const MONGO_URI='mongodb://localhost:27017/data'
app.use(express.json());
const connectDb=async()=>{
    try{
        await mongoose.connect(MONGO_URI);
        console.log('connect to MongoDb');
    }
    catch(err){
        console.error('Error connecting to MongoDB',err);
        
    }
}

const dataSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    age:{
        type:Number,
        required:true
    },
    rollno:{
        type:Number,
        required:true
    },
    dept:{
        type:String,
        requried:true
    },
    college:{
        type:String,
        requried:true
    }
});
const Data=mongoose.model('Data',dataSchema);
app.post('/data',async(req,res)=>{
 try{
    const{name,age,rollno,dept,college}=req.body;
    const data=new Data({name,age,rollno,dept,college});
    await data.save();
    res.status(201).json(data);
 }
catch(error){
    console.error('Error saving data:',error);
    res.status(500).json({error:'Internal server error'});

}
});
 
app.get('/data',async(req,res)=>{
    try{
        const data=await Data.find();
        res.json(data);
    }
    catch(error){
        console.log('Error fetching expenses:',error);
        res.status(500).json({error:'internal server error'});

    }
})


app.delete('/data/:id',async(req,res)=>{
    try{
        const expense=await Expense.findByIdAndDelete(req.params.id)
        if(!expense){
            return res.status(404).json({error:"Expense not found"})
        }
        res.json({message:"Delete successflly"})}
catch(error){
    console.log("Error deleting expenses",error)
    res.status(500).json({error:"failed to delete expense"})
}
    }
)


connectDb().then(()=>{
app.listen(PORT,()=>{
    console.log(`server is running at http://localhost:${PORT}`);
});

});