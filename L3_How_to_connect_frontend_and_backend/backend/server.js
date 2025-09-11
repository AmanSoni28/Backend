import express from 'express'; 

const app = express();

const port = process.env.PORT || 3000;     //port comes from .env or 3000

app.get('/api/jokes',(req,res)=>{
    const jokes = [
        {
            id : 1,
            title : 'First joke',
            content : 'This is First joke'
        },
        {
            id : 2,
            title : 'Second joke',
            content : 'This is Second joke'
        },
        {
            id : 3,
            title : 'Third joke',
            content : 'This is Third joke'
        },
        {
            id : 4,
            title : 'Four joke',
            content : 'This is Four joke'
        },
        {
            id : 5,
            title : 'Five joke',
            content : 'This is Five joke'
        }
    ]
    res.send(jokes);
})

app.listen(port,()=>{
    console.log(`Server at https:localhost:${port}`);
})


// <----------------Notes---------------->
// import express from 'express';     modulejs syntax, means Assemble all js file as module, when we use modulejs then in package.json 'type:module';  
// or
// const express = require('express');    Commonjs stntax, in Commonjs Assemble all the js file in synchronous, when we use Commonjs then in package.json 'type:Commonjs';

