# Turners Car Insurance — Vehicle AI Recognition

A full-stack web app that uses **Azure Custom Vision** to identify vehicle type and model from an uploaded photo. Built as a prototype for Turners Car Insurance to streamline the quote process.

## Features

- Upload a vehicle photo and get an AI-powered prediction
- Two models running in parallel:
  - **Vehicle Type** — identifies the category (e.g. sedan, SUV, van)
  - **Vehicle Model** — identifies the specific make/model (e.g. Toyota Prado)
- Manual fallback selection if confidence is below threshold
- Confidence score displayed with each result

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React + Vite |
| Backend | Node.js + Express |
| AI | Azure Custom Vision |
| Image handling | Multer |

## Project Structure

```
├── backend/
│   ├── config.js          # Environment config and constants
│   ├── server.js          # Express app entry point
│   ├── routes/
│   │   └── predict.js     # Prediction API routes
│   └── uploads/           # Temporary image storage
└── frontend/
    └── src/
        ├── App.jsx
        └── components/
            └── ImageAnalysis.jsx  # Reusable prediction component
```

## Getting Started

### Prerequisites

- Node.js v18+
- An Azure account with two Custom Vision projects (vehicle type and vehicle model)

### 1. Clone the repo

```bash
git clone <repo-url>
cd mission-1-amyaych
```

### 2. Set up the backend

```bash
cd backend
npm install
cp .env.example .env
```

Fill in your Azure credentials in `backend/.env`:

```
PORT=4000

VISION_PREDICTION_ENDPOINT=<your-endpoint>
VISION_PREDICTION_KEY=<your-key>
PROJECT_ID=<your-project-id>
PUBLISHED_MODEL_NAME=<your-iteration-name>

VISION_V2_ENDPOINT=<your-endpoint>
VISION_V2_KEY=<your-key>
PROJECT_ID_V2=<your-project-id>
PUBLISHED_MODEL_NAME_V2=<your-iteration-name>
```

Start the backend:

```bash
npm start
```

### 3. Set up the frontend

```bash
cd frontend
npm install
cp .env.example .env
```

The default `frontend/.env` points to `http://localhost:4000`. Update it if your backend runs elsewhere.

Start the frontend:

```bash
npm run dev
```

Open `http://localhost:5173` in your browser.

## Usage

1. Open the app in your browser
2. Upload a photo of a vehicle using either the **Type** or **Model** uploader
3. Click **Find my vehicle type**
4. View the AI prediction and confidence score
5. Confirm the result or select manually if needed

## Security Note

Never commit your `.env` files. Both `backend/.env` and `frontend/.env` are listed in `.gitignore`. Use the `.env.example` files as templates.
