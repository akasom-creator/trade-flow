# TradeFlow Nigeria - 30 Minute Technical Demo Script

**Audience:** Web Developers & Technical Judges
**Objective:** Showcase the complete end-to-end functionality of TradeFlow Nigeria while highlighting the modern architecture, type-safety, AI integration, and production-ready structure.

---

## ⏱️ 0:00 - 05:00 | Introduction & Architecture Overview

*   **Hook**: "Welcome to TradeFlow Nigeria. We’ve built a comprehensive ecosystem that simplifies global trade (Import & Export) for Nigerian SMEs, addressing the complex regulatory, financial, and trust barriers they face daily."
*   **The Tech Stack (Quick Touch):**
    *   **Frontend**: Next.js 14 (App Router), React 19, Tailwind CSS v4, Framer Motion for high-fidelity UI, and React Hook Form (with Zod) for robust client-side validation.
    *   **Backend**: NestJS for a modular, enterprise-grade architecture.
    *   **Database**: PostgreSQL managed via Prisma ORM for total type-safety from database to client.
*   **Codebase Peek (1-2 mins):** 
    *   Open your editor. 
    *   *Show `backend/prisma/schema.prisma`*: Highlight the `TradeListing`, `User`, or `ExportRules` models. Mention how Prisma guarantees our database structure.
    *   *Show `backend/src/ai-advisor/ai-advisor.service.ts`*: Quickly highlight the clean integration with `@google/generative-ai` for processing custom rules and insights.

---

## ⏱️ 05:00 - 12:00 | Core Feature: The Readiness Assessment & AI

*   **Action**: Log in as a Basic User (`user@tradeflow.ng` / `TradeFlow123!`).
*   **Narrative**: "Before an SME exports or imports, they need to know if they are compliant. Our Readiness Assessment takes them through critical compliance stages (Legal, QA, Logistics)."
*   **Demo**:
    *   Navigate to **Readiness Checker**.
    *   Fill out the quick questionnaire.
    *   Submit and wait for the results.
*   **Highlight**: "Behind the scenes, the backend calculates a weighted score. But more importantly, it triggers our **AI Advisor Module**." 
    *   Show the AI insights analyzing the specific weak points (e.g., "Your SONCAP certification is missing...").
    *   Mention that the prompt context dynamically includes their specific product category (e.g., Agricultural Products) and destination.

---

## ⏱️ 12:00 - 18:00 | The Premium Trade Center (Marketplace)

*   **Action**: Switch tabs or log out/in to the Admin or a Premium User account (`admin@tradeflow.ng` / `TradeFlow123!`).
*   **Narrative**: "Finding verified partners is the biggest hurdle. We built a live, transparent Marketplace..."
*   **Demo**:
    *   Navigate to **Marketplace**.
    *   Point out the diverse, seeded providers (Clearing Agents, Logistics, Textiles, Automotive). 
    *   Notice the "VERIFIED" tags on providers. Mention the Admin KYC required to get that tag.
    *   Switch to the **Live Trade Center** tab.
*   **Highlight**: "This is where Premium users post live Buy/Sell/Import/Export offers."
    *   Click **Post Trade Offer**.
    *   Fill out a quick sample listing (e.g., "Exporting 50 Units of Solar Panels to Accra").
    *   Submit. Watch it instantly appear in the feed.
*   **Codebase Peek (1 min):**
    *   *Show `frontend/src/components/marketplace/PostListingModal.tsx`*: Point out the Tier-gated logic (`if (!isPremium) { show upgrade modal }`). Show how clean the component structure is.

---

## ⏱️ 18:00 - 24:00 | Tools: Import Predictor & Export Simplifier

*   **Action**: Navigate to the **Import Predictor** or **Export Guide**.
*   **Narrative**: "Cost transparency is a nightmare at Nigerian ports. Our tools act as a rules engine."
*   **Demo**:
    *   Go to **Import Predictor**.
    *   Input mock data: CIF Value (e.g., 5,000,000 NGN), select "Machinery" (low duty) vs "Vehicles" (high duty).
    *   Calculate it. 
    *   **Highlight**: Point out the breakdown of Customs Duty, VAT (7.5%), CISS, and ETLS. Mention this mirrors the actual Nigerian Common External Tariff (CET) logic built into our backend services.

---

## ⏱️ 24:00 - 28:00 | Security & Admin Suite

*   **Action**: While still logged in as an Admin (`admin@tradeflow.ng`).
*   **Narrative**: "For a trade platform, Trust is currency. We built an entire KYC pipeline."
*   **Demo**:
    *   Navigate to **Admin Dashboard**.
    *   Show the **User Management** or **KYC Verification** queues.
    *   Show how an Admin can approve or reject a Provider application or a user's NIN/Passport submission.
*   **Highlight (Technical):**
    *   Mention the `@Roles(UserRole.ADMIN)` decorators applied across the NestJS controllers. The API endpoints simply throw `403 Forbidden` if anyone else tries to hit them, and the frontend intelligently redirects non-admins.
    *   If time permits, mention the secure webhook endpoints ready for Paystack/Flutterwave integration in production.

---

## ⏱️ 28:00 - 30:00 | Conclusion & Q&A

*   **Wrap up**: Summarize the value proposition: "A type-safe, AI-enhanced, complete trade ecosystem ready to connect Nigerian businesses to the world."
*   Leave the dashboard open on the "Live Trade Center" or the dynamic "Analytics" view for visual impact during the Q&A.
