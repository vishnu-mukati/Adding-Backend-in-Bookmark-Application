const express = require('express');
const db = require('./utils/db-connection');
const userRouter = require('./routes/userRoutes');
const cors = require('cors');
const app = express();

app.use(express.json());

app.use(cors({
     origin: 'http://127.0.0.1:5500',
  methods: ['GET','POST','PUT','DELETE'],
  credentials: true
}))

app.use('/users',userRouter);


db.sync().then(()=>{
    app.listen(4000,(err)=>{
    console.log("server is running");
})
}).catch((err)=>{
    console.log(err);
})
