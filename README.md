# TradeFlow Nigeria - Prime Trade Ecosystem 🇳🇬⚓

**TradeFlow Nigeria** is a sophisticated digital platform designed to bridge the gap between Nigerian businesses and the global market. It simplifies the complexities of international trade by providing automated export guides, AI-powered readiness assessments, and a verified marketplace of service providers.

---

## 🚀 Key Features

-   **Export Simplifier**: Instant, end-to-end guides for any product. Includes document checklists, agency requirements (NEPC, NAFDAC, SON), and estimated costs.
-   **AI Trade Coach**: Integration with **Google Gemini 1.5 Flash** to provide personalized readiness insights and market intelligence tips.
-   **Verified Marketplace**: A directory of vetted clearing agents, logistics providers, and consultants with reviews and ratings.
-   **Premium Trade Listings**: A dedicated space for verified users to post "Buy" and "Sell" offers globally.
-   **Import Predictor**: Calculate duties (CET), VAT, and surcharges for importing goods into Nigeria.
-   **Project Management**: Track your trade shipments through milestones and document management.
-   **Integrated Payments**: Secure transactions via **Paystack** and **Flutterwave**.
-   **Admin Command Center**: Complete oversight of users, providers, analytics, and platform configuration.

---

## 🛠️ Technology Stack

### Backend
-   **Framework**: [NestJS](https://nestjs.com/) (Node.js)
-   **Database**: [PostgreSQL](https://www.postgresql.org/) with [Prisma ORM](https://www.prisma.io/)
-   **AI Engine**: [Google Generative AI](https://ai.google.dev/) (Gemini API)
-   **Auth**: JWT (JSON Web Tokens) with Passport.js
-   **Validation**: Class-validator & Class-transformer

### Frontend
-   **Framework**: [Next.js 15+](https://nextjs.org/) (App Router)
-   **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
-   **Animations**: [Framer Motion](https://www.framer.com/motion/)
-   **Icons**: [Lucide React](https://lucide.dev/)
-   **Form Handling**: React Hook Form & Zod

---

## 🚦 Getting Started

### Prerequisites

-   Node.js (v18+ recommended)
-   PostgreSQL
-   Docker (Optional, for containerized deployment)

### 1. Database Setup

Ensure PostgreSQL is running and create a database named `tradeflow`:

```sql
CREATE DATABASE tradeflow;
```

### 2. Backend Setup

1.  Navigate to the backend directory:
    ```bash
    cd backend
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Configure environment variables:
    ```bash
    cp .env.example .env
    ```
    *Update `.env` with your `DATABASE_URL`, `JWT_SECRET`, `GOOGLE_AI_KEY`, and payment keys.*
4.  Initialize the database:
    ```bash
    npx prisma db push
    npx prisma db seed
    ```
5.  Start the development server:
    ```bash
    npm run start:dev
    ```

### 3. Frontend Setup

1.  Navigate to the frontend directory:
    ```bash
    cd frontend
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Start the development server:
    ```bash
    npm run dev
    ```

---

## 🐳 Docker Deployment

For a production-ready setup using Docker:

1.  Create a root-level `.env` file (see `DEPLOYMENT.md`).
2.  Run the following command:
    ```bash
    docker-compose up -d --build
    ```

---

## 🔒 Security & Best Practices

-   **Rate Limiting**: Implemented via `@nestjs/throttler` to prevent abuse.
-   **CORS**: Configured to restrict access to trusted origins.
-   **Audit Logging**: Key actions are tracked for transparency and security.
-   **Encrypted Secrets**: Ensure all secret keys are managed through environment variables.

---

## 📝 License

This project is licensed under the [MIT License](LICENSE).
