# COMP 3512 - Assignment 3

## Overview

This project is an API built with Node.js and Express. It provides access to painting, artist, and gallery information using three JSON datasets.

## Technologies Used

- Node.js
- Express.js
- JavaScript
- JSON

## Deployment

The API is hosted on Render and can be accessed at:

https://assignment-3-gew9.onrender.com

## API Endpoints and Test URLs

### Paintings

| Endpoint | Description | Test URL |
|---|---|---|
| `/api/paintings` | Retrieve all paintings | [Test](https://assignment-3-gew9.onrender.com/api/paintings) |
| `/api/painting/:id` | Retrieve a painting by ID | [Test](https://assignment-3-gew9.onrender.com/api/painting/433) |
| `/api/painting/:id` | Test an invalid painting ID | [Test](https://assignment-3-gew9.onrender.com/api/painting/sdfds) |
| `/api/painting/:id` | Test a nonexistent painting ID | [Test](https://assignment-3-gew9.onrender.com/api/painting/43374534856) |
| `/api/painting/gallery/:id` | Retrieve paintings by gallery ID | [Test](https://assignment-3-gew9.onrender.com/api/painting/gallery/7) |
| `/api/painting/gallery/:id` | Test an invalid gallery ID | [Test](https://assignment-3-gew9.onrender.com/api/painting/gallery/43374534856) |
| `/api/painting/artist/:id` | Retrieve paintings by artist ID | [Test](https://assignment-3-gew9.onrender.com/api/painting/artist/106) |
| `/api/painting/artist/:id` | Test an invalid artist ID | [Test](https://assignment-3-gew9.onrender.com/api/painting/artist/43374534856) |
| `/api/painting/year/:min/:max` | Retrieve paintings within a year range | [Test](https://assignment-3-gew9.onrender.com/api/painting/year/1850/1900) |
| `/api/painting/year/:min/:max` | Test a reversed year range | [Test](https://assignment-3-gew9.onrender.com/api/painting/year/1900/1850) |
| `/api/painting/year/:min/:max` | Test a year range with no results | [Test](https://assignment-3-gew9.onrender.com/api/painting/year/2200/2400) |
| `/api/painting/title/:text` | Search paintings by title | [Test](https://assignment-3-gew9.onrender.com/api/painting/title/self) |
| `/api/painting/title/:text` | Test a title with no matches | [Test](https://assignment-3-gew9.onrender.com/api/painting/title/dfjkghdfkgh) |

### Artists

| Endpoint | Description | Test URL |
|---|---|---|
| `/api/artists` | Retrieve all artists | [Test](https://assignment-3-gew9.onrender.com/api/artists) |
| `/api/artists/:country` | Retrieve artists by country | [Test](https://assignment-3-gew9.onrender.com/api/artists/Netherlands) |
| `/api/artists/:country` | Test a country with no matches | [Test](https://assignment-3-gew9.onrender.com/api/artists/sdfjjsdf) |
| `/api/artists/year/:country/:min/:max` | Retrieve artists by country and birth year range | [Test](https://assignment-3-gew9.onrender.com/api/artists/year/France/1800/1900) |
| `/api/artists/year/:country/:min/:max` | Test a country with no matches | [Test](https://assignment-3-gew9.onrender.com/api/artists/year/dsfdskj/1800/1900) |
| `/api/artists/year/:country/:min/:max` | Test a reversed year range | [Test](https://assignment-3-gew9.onrender.com/api/artists/year/France/1900/1700) |

### Galleries

| Endpoint | Description | Test URL |
|---|---|---|
| `/api/galleries` | Retrieve all galleries | [Test](https://assignment-3-gew9.onrender.com/api/galleries) |
| `/api/galleries/:country` | Retrieve galleries by country | [Test](https://assignment-3-gew9.onrender.com/api/galleries/france) |
| `/api/galleries/:country` | Test a country with no matches | [Test](https://assignment-3-gew9.onrender.com/api/galleries/kcvhvxchbkcj) |

## Running Locally

1. Clone the repository.
2. Install dependencies using `npm install`.
3. Start the server using `npm start`.
4. Access the API at `http://localhost:8080`.

## Repository

GitHub: https://github.com/0adel/Assignment-3