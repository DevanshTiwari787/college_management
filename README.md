# College Management MERN Project

## Backend
- Express server (`backend/server.js`) with MongoDB (URL in `backend/mongo_url.txt`)
- College CRUD and College Stats endpoints

## Frontend
- Simple HTML/CSS/JS (`frontend/`)

## How to Run
1. Install MongoDB and start the service.
2. In `backend/`, run `npm install` then `node server.js`.
3. Open `frontend/index.html` in your browser.

## Endpoints
- `POST /colleges` - Add a new college
- `GET /colleges?location=Mumbai` - Filter by location
- `PUT /colleges/:id/branches` - Update branches
- `GET /colleges/:id/stats` - Get college statistics
- `PATCH /colleges/:id/stats` - Update accreditation
