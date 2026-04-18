//setup.. this is similar to when we use default tags in html
const express = require('express')
//activate or tell app varible to be an express server
const app = express()
const router = express.Router()

//start the web server
app.listen(3000, function(){
    console.log('listening on port 3000')
})

//make an api using routes
//routes are used to handle browser requests. They look like URLs.
//The difference is that when a browser requests a route, it is dynamically
//handled by using a function.

router.get('/songs', function(req, res){
    const song = {
        title: 'Uptown Funk',
        artist: 'Mark Ronson ft. Bruno Mars',
        popularity: 10,
        genre: ['funk', 'boogie']
    }

    res.json(song)
})

//all requests that usually use an api start with /api... so the URL
//be localhost:3000/api/songs
app.use('/api', router)
app.listen(4000)