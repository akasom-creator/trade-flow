# Production Deployment Guide - TradeFlow Nigeria

Follow this guide to deploy the TradeFlow Nigeria application to a production environment (VPS, Cloud Instances, etc.).

## 📋 Prerequisites
- A server running Linux (Ubuntu 22.04+ recommended)
- **Docker** and **Docker Compose** installed
- A registered domain name (e.g., `tradeflow.ng`)
- SSL Certificate (managed via Nginx or equivalent)

## 🐳 Deployment via Docker (Recommended)

### 1. Externalize Environment Variables
Create a `.env` file in the root directory by copying the example from the backend:
```bash
cp backend/.env.example .env
```
Update the following critical values:
- `JWT_SECRET`: Random long string.
- `POSTGRES_PASSWORD`: Secure database password.
- `PAYSTACK_SECRET_KEY`: Production key from Paystack.
- `FLUTTERWAVE_SECRET_KEY`: Production key from Flutterwave.
- `FLUTTERWAVE_SECRET_HASH`: A random string you set in the Flutterwave dashboard.
- `NEXT_PUBLIC_API_URL`: Your production API URL (e.g., `https://api.tradeflow.ng/api`).

### 2. Launch the Application
```bash
docker-compose up -d --build
```
This will start:
- **Database**: Port 5432
- **Backend API**: Port 3001
- **Frontend App**: Port 3000

### 3. Initialize the Database
```bash
docker-compose exec backend npm run db:push
docker-compose exec backend npm run db:seed
```

---

## 🛠️ Manual Webhook Configuration

### Paystack
1. Go to **Settings > API Keys & Webhooks**.
2. Set the **Webhook URL** to: `https://your-api.com/api/payments/webhook/paystack`.
3. Paystack automatically uses your Secret Key for HMAC signature verification (this is already handled by our code).

### Flutterwave
1. Go to **Settings > Webhooks**.
2. Set the **Webhook URL** to: `https://your-api.com/api/payments/webhook/flutterwave`.
3. Set a **Secret Hash** (e.g., `TRF_SECURE_2024`).
4. Update your `.env` with `FLUTTERWAVE_SECRET_HASH=TRF_SECURE_2024`.

---

## 🛡️ Best Practices
1. **Nginx Reverse Proxy**: Use Nginx to handle SSL (HTTPS) and route traffic to ports 3000 and 3001.
2. **Backups**: Ensure regular backups of the `postgres_data` Docker volume.
3. **Logs**: Use `docker-compose logs -f` to monitor production health.
