# SealPdf | PDF Watermarker Web App

> A full-stack web application for selling personalised PDF templates. 
Users choose a template, enters their name at checkout, and receives a watermarked copy, while protecting digital products from resale.

![Stack](https://img.shields.io/badge/React-18-blue?logo=react) 
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript) 
![Node.js](https://img.shields.io/badge/Node.js-Express-green?logo=node.js) 
![MySQL](https://img.shields.io/badge/MySQL-MariaDB-orange?logo=mysql) 
![Docker](https://img.shields.io/badge/Docker-Compose-blue?logo=docker)
![Vite](https://img.shields.io/badge/Vite-pink?logo=vite)
![Redux](https://img.shields.io/badge/Redux-Toolkit-yellow?logo=redux) 

---

## Features

- 🛒 **Product catalogue**: browse PDF templates by layout (portrait / landscape)
- 🛍️ **Shopping cart**: add multiple items, adjust quantities
- ✍️ **Custom watermark**: user enters their name at checkout; it's stamped diagonally across page 1 of every downloaded PDF
- 🔒 **Original PDFs protected**: watermarking happens in-memory via `pdf-lib`; files on disk are never modified
- 📦 **Dockerised database**: MariaDB via Docker Compose for zero-config local setup
- 🚀 **v2 in progress**: multi-page watermarking, payment integration

---

## Tech Stack

| Layer       | Technology                                     |
|-------------|------------------------------------------------|
| Frontend    | React 18, TypeScript, Vite, Redux Toolkit      |
| Backend     | Node.js, Express, Cors, TypeScript, `pdf-lib`  |
| Database    | MariaDB (MySQL-compatible), Docker             |
| Styling     | Custom CSS                                     |

---

## Project Structure

```
SealPdf/
├── backend/           # Express API server
│   ├──fonts/
│   ├──images/         # Cover images served statically
│   ├── pdfs/          # Original PDF files (never served directly)
│   ├── src/
│   │   └── server.ts  # API + watermark logic
│   └── .env.example   # Backend environment variables        
|
|
├── frontend/          # React + Vite SPA
│   ├── public/
│   ├── src/
│   │   ├── frontendImages/
│   │   ├── lib/       # Redux store + slices
│   │   ├── pages/     # Home, product pages, cart, downloads
│   │   └── images/    # Template cover images
│   │   └── (several .tsx files)
│   └── .env.example   # Frontend environment variables
│
|
├── sql export files/ # Database seed data
|
|
├── docker-compose.yml # MariaDB database container
└── README.md   
```

---

## Local Development

### Prerequisites

- Node.js 18+
- Docker & Docker Compose
- npm

### 1. Start the database

```bash
docker compose up -d
```
This starts a MariaDB instance its given port in Docker


### 2. Seed the database

Connect to the database (e.g. via HeidiSQL, TablePlus, or the CLI) and import the sql file in `sql/`

<!-- ```bash
# Using Docker exec:
docker exec -i $(docker compose ps -q database) \
  mysql -u watermark -pwatermark watermark < phil_export.sql
``` -->

### 3. Start the backend

```bash
cd backend
npm install
npm run dev
```

The API runs on **http://localhost:8080** (for example).


### 4. Start the frontend

```bash
cd frontend
npm install
cp .env.example .env   # uses http://localhost:8081 by default
npm run dev
```

The app opens at **http://localhost:5173**.

---

## API Endpoints

| Method | Path        | Description                                          |
|--------|-------------|------------------------------------------------------|
| `GET`  | `/health`   | Health check                                         |
| `POST` | `/homepage` | Returns all products from the database               |
| `POST` | `/checkout` | Saves order; returns watermarked download links      |
| `GET`  | `/download` | Streams a watermarked PDF (`?file=pink&watermark=…`) |

### Watermark endpoint

```
GET /download?file=pink&watermark=Jane%20M%C3%BCller
```

- Reads `pdfs/pink.pdf` from disk
- Stamps the watermark text across **selected pages only**
<!-- - Streams the result as `application/pdf` -->
- **The source file is never modified**

---

## Roadmap

- [x] Product catalogue with shopping cart
- [x] In-memory PDF watermarking (page 1)
- [x] Multi-page watermarking (v2)
- [ ] Stripe payment integration (v3)
- [ ] User accounts & order history
- [ ] Admin dashboard

### Mini Updates:
- [ ] make new product additions dynamic via database 
<br />(e.g. a new row in products & a new table/column holding product description for individual product pages)
- [ ] Landscape Watermark stamps need to be resized
- [ ] current font 'Asset Regular' need to be changed
- [ ] new font selections to be included
- [x] warning: "Don't close this page until all files are downloaded needs to be bigger"
- [ ] Change PDFs to (actual) better PDF-products

---

## Licence

Personal portfolio project. <br />Not for commercial redistribution.


## Author
Philippa Aboyi