//setup.. this is similar to when we use default tags in html
const express = require('express')
//we have to use cors in order to host a front end and backend on the same device
var cors = require('cors')
//activate or tell app varible to be an express server
const app = express()
app.use(cors())
const router = express.Router()

//make an api using routes
//routes are used to handle browser requests. They look like URLs.
//The difference is that when a browser requests a route, it is dynamically
//handled by using a function.

router.get('/songs', function(req, res){
    const songs = [
        {
            title: 'We Found Love',
            artist: 'Rihanna',
            popularity: 10,
            genre: ['electro house']
        },
        {
            title: 'Happy',
            artist: 'Pharrell Williams',
            popularity: 10,
            genre: ['soul', 'new soul']
        }
    ]
    res.json(songs)
})

//all requests that usually use an api start with /api... so the URL
//be localhost:3000/api/songs
app.get('/', (req, res) => {
  res.redirect('/api/songs')
})

app.use('/api', router)
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});