require("dotenv").config();
const express =require('express');
const app = express();
const path =  require('path');

const Port = process.env.PORT;

app.use((req,res,next)=>{
const time = new Date();
 console.log(`${req.method} | ${req.url} | ${time}`)
 next();
});


app.use(express.json)
app.use(express.static(path.join(__dirname ,"public")));



app.get('/',(req,res)=>{
	res.send('My week 2 api');
}); 

//user cred
app.post('/user',(req,res)=>{
	const {name ,email} =req.body;
	if(!name || !email ){
		return res.status(400).json({error: 'missing cred'});
	};
	res.send(`hello ${name} your email is ${email}`);
})

app.get('/user/:id', (req,res)=>{
	res,send(`User ${req.params.id} profile`);
});

app.use((req,res)=>{
	res.status(404).json({error :"not found"})
})

app.listen(Port,()=>{
	console.log(`active on ${Port}`)
});