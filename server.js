require("dotenv").config();

const express =require('express');
const app = express();
const path =  require('path');

const Port = process.env.PORT;


app.use((req,res,next)=>{
	console.log(`${req.url}  | ${req.method} | ${res.body}`);
	next();
});

app.use('/user',express.json());
app.use(express.urlencoded({extended:true}));

app.use(express.static(path.join(__dirname,'public')));

app.get('/',(req,res)=>{
	res.send('myFirsr api');
});

app.post('/user',(req,res)=>{
	const {name , email} = req.body;
	if(!name || !email){
		return res.status(400).json({error : 'missing name or email'});
	}
 res.send(`hello, ${name} your email is ${email}`);
});

app.use((req,res)=>{
	res.status(404).json({error:'not found'});
});

app.use((err,req,res,next)=>{
	console.error(err.stack);
	res.status(500).json({error:'server error'});
});

app.listen(Port,()=>{
	console.log(`server running on port ${Port}`);
});