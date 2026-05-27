# 💰 Finance API — Personal Finance REST API

![Node.js](https://img.shields.io/badge/Node.js-18+-339933?style=flat-square&logo=node.js&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-7.x-47A248?style=flat-square&logo=mongodb&logoColor=white)
![Swagger](https://img.shields.io/badge/Swagger-OpenAPI%203.0-85EA2D?style=flat-square&logo=swagger&logoColor=black)
![JWT](https://img.shields.io/badge/JWT-Auth-000000?style=flat-square&logo=jsonwebtokens)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

A REST API for personal finance management built with Node.js, Express and MongoDB. Features JWT authentication, full CRUD for transactions and categories, monthly summaries with aggregations, pagination, and complete Swagger documentation.

## 📸 Preview

> Swagger UI documentation available at `/api-docs` with all endpoints documented and testable directly in the browser.

## 🚀 Features

- 🔐 JWT authentication (register, login, protected routes)
- 💸 Full CRUD for financial transactions (income and expenses)
- 🏷️ Category management with custom color and icon
- 📊 Monthly financial summary (total income, expenses, balance, breakdown by category)
- 🔍 Filters by type, category and date range
- 📄 Pagination on transaction listing
- 📖 Complete Swagger/OpenAPI 3.0 documentation
- 🔒 Each user only sees their own data

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Node.js + Express | REST API server |
| MongoDB + Mongoose | NoSQL database with ODM |
| JWT (jsonwebtoken) | Authentication |
| bcryptjs | Password hashing |
| Swagger (swagger-jsdoc + swagger-ui-express) | API documentation |
| dotenv | Environment variables |

## 📁 Project Structure

```
finance-api/
├── src/
│   ├── config/
│   │   ├── database.js        # MongoDB connection
│   │   └── swagger.js         # Swagger configuration
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── transactionController.js
│   │   └── categoryController.js
│   ├── middleware/
│   │   └── auth.js            # JWT middleware
│   ├── models/
│   │   ├── User.js
│   │   ├── Transaction.js
│   │   └── Category.js
│   ├── routes/
│   │   ├── auth.js            # With Swagger JSDoc
│   │   ├── transactions.js    # With Swagger JSDoc
│   │   └── categories.js      # With Swagger JSDoc
│   └── server.js
├── .env.example
├── .gitignore
└── package.json
```

## ⚙️ How to Run Locally

### Prerequisites
- Node.js 18+
- MongoDB installed and running locally (or a free MongoDB Atlas cluster)

### 1. Clone the repository
```bash
git clone https://github.com/pedrcs44-wq/finance-api.git
cd finance-api
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure environment variables
```bash
cp .env.example .env
```

Edit `.env`:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/financeapi
JWT_SECRET=your_strong_secret_key
NODE_ENV=development
```

### 4. Start the server
```bash
npm run dev
```

Access the API at `http://localhost:5000`  
Access the documentation at `http://localhost:5000/api-docs`

## 📖 API Documentation

Full interactive documentation available via **Swagger UI** at `/api-docs`. All endpoints can be tested directly in the browser.

## 🔌 API Endpoints

### Auth
| Method | Endpoint | Description | Auth |
|---|---|---|---|
| POST | `/api/auth/register` | Register new user | ❌ |
| POST | `/api/auth/login` | Login and get JWT token | ❌ |
| GET | `/api/auth/me` | Get authenticated user data | ✅ |

### Transactions
| Method | Endpoint | Description | Auth |
|---|---|---|---|
| GET | `/api/transactions` | List transactions (with filters + pagination) | ✅ |
| GET | `/api/transactions/summary` | Monthly financial summary | ✅ |
| GET | `/api/transactions/:id` | Get transaction by ID | ✅ |
| POST | `/api/transactions` | Create transaction | ✅ |
| PUT | `/api/transactions/:id` | Update transaction | ✅ |
| DELETE | `/api/transactions/:id` | Delete transaction | ✅ |

### Categories
| Method | Endpoint | Description | Auth |
|---|---|---|---|
| GET | `/api/categories` | List categories | ✅ |
| POST | `/api/categories` | Create category | ✅ |
| PUT | `/api/categories/:id` | Update category | ✅ |
| DELETE | `/api/categories/:id` | Delete category | ✅ |

## 📊 Summary Endpoint Example

```
GET /api/transactions/summary?month=5&year=2025
Authorization: Bearer <token>
```

Response:
```json
{
  "period": { "month": 5, "year": 2025 },
  "income":  { "total": 5000.00, "count": 2 },
  "expense": { "total": 1850.50, "count": 8 },
  "balance": 3149.50,
  "byCategory": [...]
}
```

## 🗃️ MongoDB Schema

```
users       → name, email, password (hashed), timestamps
categories  → name, type, color, icon, user (ref), timestamps
transactions → description, amount, type, category (ref), date, notes, user (ref), timestamps
```

## 🔐 Security

- Passwords hashed with **bcryptjs** (salt rounds: 10)
- Routes protected via **JWT middleware**
- Each user only accesses their own data (userId scoped queries)
- `.env` file not tracked by git

## 📄 License

This project is licensed under the MIT License.

---

Developed by **Pedro Henrique** · [LinkedIn](https://linkedin.com/in/pedro-henrique-04b062397) · [GitHub](https://github.com/pedrcs44-wq)
