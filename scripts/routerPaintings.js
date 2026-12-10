
const data = require('./dataProvider.js');


// Handles painting-related API routes
const handlePaintings = (app) => {

    // Get all paintings
    app.get('/api/paintings', (req, resp) => {
        resp.json(data.paintings);
    });

    // Get a painting by ID
    app.get('/api/painting/:id', (req, resp) => {
        const id = req.params.id;

        const match = data.paintings.find(painting =>
            painting.paintingID == id
        );

        if (match) {
            resp.json(match);
        } else {
            resp.json({ message: "No painting found for provided id" });
        }
    });

    // Get paintings by gallery ID
    app.get('/api/painting/gallery/:id', (req, resp) => {
        const id = req.params.id;

        const matches = data.paintings.filter(painting =>
            painting.gallery.galleryID == id
        );

        if (matches.length > 0) {
            resp.json(matches);
        } else {
            resp.json({ message: "No paintings found for provided gallery id" });
        }
    });

    // Get paintings by artist ID
    app.get('/api/painting/artist/:id', (req, resp) => {
        const id = req.params.id;

        const matches = data.paintings.filter(painting =>
            painting.artist.artistID == id
        );

        if (matches.length > 0) {
            resp.json(matches);
        } else {
            resp.json({ message: "No paintings found for provided artist id" });
        }
    });

    // Get paintings within a year range
    app.get('/api/painting/year/:min/:max', (req, resp) => {
        const min = Number(req.params.min);
        const max = Number(req.params.max);

        const matches = data.paintings.filter(painting =>
            painting.yearOfWork >= min &&
            painting.yearOfWork <= max
        );

        if (matches.length > 0) {
            resp.json(matches);
        } else {
            resp.json({ message: "No paintings found for provided year range" });
        }
    });

    // Search paintings by title
    app.get('/api/painting/title/:text', (req, resp) => {
        const searchText = req.params.text.toLowerCase();

        const matches = data.paintings.filter(painting =>
            painting.title.toLowerCase().includes(searchText)
        );

        if (matches.length > 0) {
            resp.json(matches);
        } else {
            resp.json({ message: "No paintings found for provided title" });
        }
    });
};

// Exports function

module.exports = {
    handlePaintings
};

/* 

Test Links:


localhost:8080/api/paintings
localhost:8080/api/painting/433
localhost:8080/api/painting/sdfds
localhost:8080/api/painting/43374534856
localhost:8080/api/painting/gallery/7
localhost:8080/api/painting/gallery/43374534856
localhost:8080/api/painting/artist/106
localhost:8080/api/painting/artist/43374534856
localhost:8080/api/painting/year/1850/1900
localhost:8080/api/painting/year/1900/1850
localhost:8080/api/painting/year/2200/2400
localhost:8080/api/painting/title/self
localhost:8080/api/painting/title/dfjkghdfkgh

*/
