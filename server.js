const express = require('express')
const app = express()
app.use(express.static('public'))

app.get('/', function (req,res){
    res.sendFile(__dirname + '/views/index.html')
})

app.get('/about', function (req,res){
    res.sendFile(__dirname + '/views/about.html')
})

app.get('/test', (req,res)=> {
    res.send('<p>Success!!</p>')
})







app.listen(3000)