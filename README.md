# Spoon N Fork

A food ordering web application built with React, Express, and MongoDB. Users can browse the menu, create an account, sign in, manage their profile, place orders, and view their order history.

## Features

- Browse and search food items by name and category
- Sign up and log in with password hashing and JWT authentication
- View and edit the signed-in user's profile
- Add food to a cart and place orders
- View order history

## Tech stack

- **Frontend:** React 18, React Router, Bootstrap
- **Backend:** Node.js, Express
- **Database:** MongoDB with Mongoose
- **Authentication:** JSON Web Tokens and bcrypt

## Prerequisites

- Node.js and npm
- MongoDB, either local or hosted
- MongoDB menu data in the `food_items` and `foodCategory` collections

The backend expects these collections in the database referenced by `MONGO_URL`. The menu data should include food documents with `name`, `img`, `CategoryName`, and an `options` array containing price mappings. Category documents should include `CategoryName`.

## Setup

### 1. Configure the backend

```bash
cd backend
npm install
```

Copy `backend/.env.example` to `backend/.env` and set values for your environment:

```env
PORT=5000
MONGO_URL=mongodb://localhost:27017/spoonNfork
JWT_SECRET=replace-with-a-long-random-secret
FRONTEND_URL=http://localhost:3000
```

Use a long, unique secret for `JWT_SECRET`. Do not commit `.env` or put real credentials in source control.

Start the backend:

```bash
node index.js
```

The API listens on port `5000` by default. It requires MongoDB to be available before it starts.

### 2. Configure the frontend

In another terminal:

```bash
cd frontend
npm install
```

Copy `frontend/.env.example` to `frontend/.env`. For a local backend, it can remain:

```env
REACT_APP_API_URL=http://localhost:5000
```

Start the React development server:

```bash
npm start
```

Open [http://localhost:3000](http://localhost:3000).

## API overview

All request and response bodies use JSON.

| Method | Endpoint | Authentication | Description |
| --- | --- | --- | --- |
| `GET` | `/` | No | Backend welcome response |
| `GET` | `/health` | No | Backend and database status |
| `POST` | `/api/createuser` | No | Create an account |
| `POST` | `/api/loginUser` | No | Log in and receive a JWT |
| `POST` | `/api/foodData` | No | Get menu items and categories |
| `GET` | `/api/profile` | Yes | Get the current user's profile |
| `PUT` | `/api/profile` | Yes | Update the current user's name and address |
| `POST` | `/api/auth/orderData` | Yes | Place an order |
| `POST` | `/api/auth/myOrderData` | Yes | Get the current user's order history |

For authenticated endpoints, send the JWT in the `auth-token` request header. The API associates profile and order requests with the user identified by that token.

## Tests and production build

Run frontend tests:

```bash
cd frontend
npm test -- --watchAll=false
```

Create a production frontend build:

```bash
cd frontend
npm run build
```

The backend currently has no automated test suite.

## Update the MongoDB food catalog

The curated names, descriptions, and image URLs are stored in `frontend/src/data/foodCatalog.json`. To apply them to matching records in the MongoDB `food_items` collection, configure `backend/.env` and run:

```bash
cd backend
npm run update:food-catalog
```

The script updates only each matching record's `description` and `img` fields. It reports catalog entries that do not match a database record.
