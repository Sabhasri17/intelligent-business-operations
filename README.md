# Intelligent Business Operations and Decision-Making System

A MERN Stack-based business management application designed to simplify retail business operations and support data-driven decision-making.

## Project Overview

The Intelligent Business Operations and Decision-Making System helps businesses manage their daily activities through a centralized platform. It provides modules for product management, inventory tracking, sales, employee management, expense monitoring, and business analytics.

It also includes a rule-based AI Assistant that analyses business information and provides useful insights and recommendations.

## Key Features

- **Dashboard:** Overview of business performance and key metrics.
- **User Authentication:** Secure login and registration with role-based access.
- **Product Management:** Add, view, update, delete, and search products.
- **Inventory Management:** Monitor stock levels and identify low-stock and out-of-stock products.
- **Sales Management:** Record and manage sales transactions.
- **Employee Management:** Manage employee information with admin access.
- **Expense Management:** Track and manage business expenses.
- **Analytics:** View revenue, expenses, profit, and sales insights through charts.
- **AI Assistant:** Provides rule-based business insights and recommendations.
- **Settings:** Manage profile information and application preferences.
- **Dark Mode:** Switch between light and dark themes.

## Technology Stack

**Frontend**
- React.js
- Vite
- Tailwind CSS
- JavaScript
- Axios
- Recharts
- Lucide React

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcryptjs

## Project Structure

```text
intelligent-business-operations/
├── client/
│   ├── src/
│   │   ├── pages/
│   │   ├── assets/
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   └── package.json
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Sabhasri17/intelligent-business-operations.git
cd intelligent-business-operations
```

### 2. Setup Backend

```bash
cd server
npm install
```

Create a `.env` file inside the server folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Start the backend:

```bash
npm run dev
```

### 3. Setup Frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Open the local URL provided by Vite in your browser.

## AI Assistant Note

The AI Assistant currently uses JavaScript-based keyword matching and predefined business logic to analyse available business information and provide responses. It does not currently integrate an external AI model or API.

## Project Purpose

The main objective of this project is to provide a centralized business management solution that helps retail businesses organize operations, monitor performance, and make informed decisions.

## Author
[![Live Demo](https://img.shields.io/badge/Live-Demo-brightgreen?style=for-the-badge&logo=vercel)](https://client-drab-five-10.vercel.app/)
