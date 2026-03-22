const dotenv = require('dotenv');
dotenv.config(
    {quiet:true}
);

const express = require('express');

const path = require('path');

const app = express();

const PORT = process.env.PORT;

const publicpath = path.join(__dirname, 'public');
const pagespath = path.join(publicpath, 'pages');

app.get('/', function (req,res){
    const filepath = path.join(pagespath, 'index.html');
    res.sendFile(filepath);
})

app.use("/assets", express.static(path.join(publicpath, 'assets')));

app.listen(PORT, function(){
    console.log('Rodando em http://localhost:'+ PORT);
})