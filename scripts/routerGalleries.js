
const data = require('./dataProvider.js');


// Handles gallery-related API routes
const handleGalleries = (app) => {

    // Gets all galleries                                                               //  /api/galleries

    app.get('/api/galleries', (req, resp) => {                                          //  Returns JSON for all galleries
        resp.json(data.galleries);
    });



    // Gets galleries by country                                                        //  /api/galleries/country

    app.get('/api/galleries/:country', (req, resp) => {                                 //  Returns JSON for all galleries from the specified
        const country = req.params.country.toLowerCase();                               //  country. This should be case insensitive

        const matches = data.galleries.filter(gallery =>
            gallery.GalleryCountry.toLowerCase() === country
        );

        if (matches.length > 0) {
            resp.json(matches);
        } 
        
        else {
            resp.json({ message: "No galleries found for provided country" });
        }

    });
};



// Exports function

module.exports = {
    handleGalleries
};



/*
Test Links:


localhost:8080/api/galleries
localhost:8080/api/galleries/france
localhost:8080/api/galleries/France
localhost:8080/api/galleries/kcvhvxchbkcj

*/