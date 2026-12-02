# Lujan Rebuild — E-commerce Platform (learning project)

A full-stack online store built to practice professional software engineering:
data modeling, auth, payments, testing, CI/CD and deployment.
This is a portfolio project, not a live store.

## 1. Problem & goal

Customers need to find grooming products quickly, choose the right variant
(color, size), and pay online. The store owner needs to manage products,
stock and orders without touching code.

## 2. MVP scope

### Customer user stories

- As a customer, I can browse a list of products.
- As a customer, I can filter products by brand, category, color and size.
- As a customer, I can open a product page and choose a variant.
- As a customer, I can sign up and log in with my email + password,
  or with my phone number + a one-time SMS code.
- As a customer, I can add variants to my cart and change quantities.
- As a customer, I can check out with a shipping address.
  (MVP: the order is created with status `PENDING`; online payment comes next.)
- As a customer, I can see my past orders and their status.

### Admin user stories

- As an admin, I can create, edit and soft-delete products, variants,
  brands and categories.
- As an admin, I can update stock.
- As an admin, I can see all orders and change their status.

## 3. Out of scope (for now)

- Wholesale / B2B prices
- Multiple currencies
- Discount codes and coupons
- Product reviews and wishlist
- Shipping-provider integration (a flat shipping fee is used instead)
- Mobile app
- Online payment gateway (planned right after MVP: Zarinpal, using its sandbox)

## 4. Decisions

| Decision          | Choice                                          | Why                                                                           |
| ----------------- | ----------------------------------------------- | ----------------------------------------------------------------------------- |
| Architecture      | Next.js full-stack (App Router)                 | One codebase; common in job listings                                          |
| Database          | PostgreSQL + Prisma 7                           | Relational data, strong typing, migrations                                    |
| Money             | Integer Toman (`Int`)                           | No floating-point errors; Toman has no decimals                               |
| Currency          | Toman only                                      | Single market; multi-currency is out of scope                                 |
| Deleting products | Soft delete (`deletedAt`)                       | Old orders must keep their history                                            |
| Order prices      | Snapshot in `order_items`                       | Price changes must not change past orders                                     |
| Login             | Email + password **or** phone + SMS code        | Phone login is standard for Iranian users; email suits international users    |
| Payment           | Zarinpal, after MVP                             | Ship a working store first, then add payment                                  |
| UI language       | Persian, right-to-left (RTL)                    | Target customers are Persian speakers; code, commits and docs stay in English |
| Font              | Vazirmatn, self-hosted from npm                 | Free, made for Persian; no dependency on Google Fonts                         |
| Numbers           | Persian digits (`Intl.NumberFormat("fa-IR")`)   | Natural for Persian readers; stored as plain integers                         |
| Theme             | Light + dark, follows the system, with a toggle | Comfort and accessibility; uses `next-themes`                                 |

## 5. Open questions

- SMS provider for login codes (e.g. Kavenegar, SMS.ir)?

## 6. Getting started

```bash
npm install
cp .env.example .env        # then set DATABASE_URL
npx prisma migrate dev      # create tables
npx prisma generate         # build the Prisma client
npx prisma db seed          # add test data
npm run dev
```

## 7. Roadmap

- [x] Phase 0 — Requirements (this file)
- [x] Phase 1 — Data model
- [ ] Phase 2 — Tooling: Prettier, strict TypeScript, CI
- [x] Phase 3 — Database: schema, migrations, seed
- [ ] Phase 4 — Features: products → auth → cart → checkout → admin → payment (Zarinpal)
- [ ] Phase 5 — Tests and CI checks on every pull request
- [ ] Phase 6 — Deployment (staging first)
- [ ] Phase 7 — Monitoring, logging, backups
