CINOVA — Deployment Guide

This guide explains how to run and deploy CINOVA.

Requirements

- Node.js
- npm
- A TMDB API key
- Git

1. Clone the Repository

git clone https://github.com/theunknownfilevault-hash/CINOVA.git
cd CINOVA

2. Install Dependencies

npm install

3. Configure Environment Variables

Create a ".env" file in the project root.

Add:

VITE_TMDB_API_KEY=your_tmdb_api_key_here

Replace the placeholder with your own TMDB API key.

Never commit your actual ".env" file.

4. Run Locally

npm run dev

Open the local URL provided by Vite.

5. Build for Production

npm run build

The production files will be generated in the "dist" directory.

6. Deployment

CINOVA can be deployed using a compatible static hosting platform such as Vercel.

Configure the environment variable "VITE_TMDB_API_KEY" in the hosting platform before deployment.

Important

CINOVA is an independent movie discovery project. It uses TMDB for movie metadata and imagery and does not host or distribute movie files.
