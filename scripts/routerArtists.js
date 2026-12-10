
const data = require('./dataProvider.js');


// Handles artist-related API routes
const handleArtists = (app) => {

    // Gets all artists                                                                 //  /api/artists

    app.get('/api/artists', (req, resp) => {                                            //  Returns JSON for all artists.
        resp.json(data.artists);
    });


    
    // Gets artists by country                                                          //  /api/artists/country

    app.get('/api/artists/:country', (req, resp) => {                                   //  Returns JSON for all artists from the specified country. 
        const country = req.params.country.toLowerCase();                               //  This should be case insensitive.

        const matches = data.artists.filter(artist =>
            artist.Nationality.toLowerCase() === country
        );

        if (matches.length > 0) {
            resp.json(matches);
        } 
        
        else {
            resp.json({ message: "No artists found for the provided country" }); 
        }

    });


    
    // Gets artists by country and year of birth                                        //  /api/artists/country/year/min/max
    
    app.get('/api/artists/year/:country/:min/:max', (req, resp) => {                    //  Returns JSON for all artists from the specified country
        const country = req.params.country.toLowerCase();                               //  whose years are between the two provided years. 
        const min = Number(req.params.min);                                             //  This should be case insensitive
        const max = Number(req.params.max);

        const matches = data.artists.filter(artist =>
            artist.Nationality.toLowerCase() === country &&
            Number(artist.YearOfBirth) >= min &&
            Number(artist.YearOfBirth) <= max
        );

        if (matches.length > 0) {
            resp.json(matches);
        } 
        
        else {
            resp.json({ message: "No artists found for provided country and year range" });
        }

    });
};



// Exports function

module.exports = {
    handleArtists
};



/* 

Test Links: 


localhost:8080/api/artists
localhost:8080/api/artists/France
localhost:8080/api/artists/year/France/1800/1900
localhost:8080/api/artists/sdfjjsdf

*/