//setup.. this is similar to when we use default tags in html
const express = require('express')
//activate or tell app varible to be an express server
const app = express()

//start the web server
app.listen(3000, function(){
    console.log('listening on port 3000')
})

//make an api using routes
//routes are used to handle browser requests. They look like URLs.
//The difference is that when a browser requests a route, it is dynamically
//handled by using a function.

//GET or a regular request when someone goes to http://localhost:3000/hello
//when using a function on a route, we almost always have a parameter or handle a response and request
app.get('/hello', function(req, res){
    res.send('<h1>Hello Express</h1>')
})

app.get('/goodbye', function(req, res){
    res.send('<h1>Goodbye Express</h1>')
})