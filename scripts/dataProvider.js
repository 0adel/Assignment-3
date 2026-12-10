const path = require('path');
const fs = require('fs');

// Loads Artists

const artistsPath = path.join(__dirname, '../data', 'artists.json');
const artistsJSON = fs.readFileSync(artistsPath, 'utf8');
const artists = JSON.parse(artistsJSON);                                                     //   JSON.parse() converts JSON text into JS data that we can manipulate.


// Loads Galleries

const galleriesPath = path.join(__dirname, '../data', 'galleries.json');
const galleriesJSON = fs.readFileSync(galleriesPath, 'utf8');
const galleries = JSON.parse(galleriesJSON);


// Loads Paintings

const paintingsPath = path.join(__dirname, '../data', 'paintings-nested.json');
const paintingsJSON = fs.readFileSync(paintingsPath, 'utf8');
const paintings = JSON.parse(paintingsJSON);


// Exports all three JSON datasets.

module.exports = {                                                                          //  module.exports makes each datasets available to other JS files.
    artists,
    galleries,
    paintings
};
