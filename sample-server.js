const express = require('express');                                                     //  Imports Express.
const app = express();                                                                  //  Creates application.
const path = require('path');                                                           //  Imports path.



// Import routers
const routerArtists = require('./scripts/routerArtists.js');
const routerGalleries = require('./scripts/routerGalleries.js');
const routerPaintings = require('./scripts/routerPaintings.js');



// Serves static files from  folder
app.use('/static', express.static(path.join(__dirname, 'public')));                     // Tutorial 9: (6)



// Test route
app.get('/', (req, resp) => {
    resp.send('Assignment 3 API is running!');
});



// Sets up API routes
routerArtists.handleArtists(app);
routerGalleries.handleGalleries(app);
routerPaintings.handlePaintings(app);



let port = 8080;                                                                        // Tutorial 9: (4)
app.listen(port, () => {
    console.log("Server running at port= " + port);
});
