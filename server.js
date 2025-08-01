const express=require('express');
const mongoose=require('mongoose');
const cors=require('cors')
const app=express();
app.use(cors());

const PORT=3000;
const MONGO_URI='mongodb://localhost:27017/exp'
app.use(express.json());
const connectDb=async()=>{
    try{
        await mongoose.connect(MONGO_URI);
        console.log('connect to MongoDb');
    }
    catch(err){
        console.error('Error connecting to MongoDB',err);
        process.exit(1);
    }
}

const expenseSchema=new mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    amount:{
        type:Number,
        required:true
    }
});
const Expense=mongoose.model('Expense',expenseSchema);
app.post('/expense',async(req,res)=>{
 try{
    const{title,amount}=req.body;
    const expense=new Expense({title,amount});
    await expense.save();
    res.status(201).json(expense);
 }
catch(error){
    console.error('Error saving expense:',error);
    res.status(500).json({error:'Internal server error'});

}
});
 
app.get('/expense',async(req,res)=>{
    try{
        const expense=await Expense.find();
        res.json(expense);
    }
    catch(error){
        console.log('Error fetching expenses:',error);
        res.status(500).json({error:'internal server error'});

    }
});
app.delete('/expense/:id',async(req,res)=>{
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
app.put('/expense/:id',async(req,res)=>{
    try{
        const updateexpense=await Expense.findByIdAndUpdate(req.params.id,req.body,{new:true})
        if(!updateexpense){
            return res.status(404).json({error:"Expense not found"})
        }
res.json({message:"edited successfully"})
    }
    catch(error){
        console.log("Error editing Expense",error)
        res.status(500).json({error:"failed to edit expense"})
    }
})

connectDb().then(()=>{
app.listen(PORT,()=>{
    console.log(`server is running at http://localhost:${PORT}`);
});

});