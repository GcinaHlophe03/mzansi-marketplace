# MzansiMarketplace - Documentation & Project Status

> [!NOTE]
> MzansiMarketplace is a highly scalable, enterprise-grade e-commerce and booking platform engineered specifically for local South African businesses. The platform serves as a unified ecosystem enabling businesses to showcase products, list operational services, manage real-time appointments, facilitate secure communication, and process digitized transactions seamlessly.

---

## 1. Technical Architecture & Stack

The backend is constructed using **Microsoft ASP.NET Core** combined with **Entity Framework Core** and **SQL Server**. Built on the principles of **Clean Architecture**, the solution strictly decouples core business logic from infrastructural dependencies.

### Tech Stack
| Layer / Component | Technology Selected | Architectural Purpose |
| :--- | :--- | :--- |
| **Core Framework** | ASP.NET Core Web API (C#) | High-throughput, cross-platform RESTful application layer. |
| **Data Access ORM** | Entity Framework Core | Code-First relational mapping and tracking. |
| **Database Engine** | SQL Server | Robust relational transactional storage. |
| **Authentication** | JWT Bearer Authentication | Stateless, token-based decoupled user session security. |
| **Object Mapping** | AutoMapper | Automated conversion between DB entities and DTOs. |
| **API Documentation** | Swagger / OpenAPI | Interactive testing interface. |
| **Frontend Client** | React (Next.js/Vite) | Decoupled Single Page Application (SPA). |

### Clean Architecture Layers
1. **Domain Layer (`MzansiMarketplace.Domain`)**: Data entities, model properties, relationships, and localized domain rules.
2. **Application Layer (`MzansiMarketplace.Application`)**: Service contracts, orchestration services, DTO schemas, and business validators.
3. **Infrastructure Layer (`MzansiMarketplace.Infrastructure`)**: EF Core `DbContext`, repository instances, token generators.
4. **API Layer (`MzansiMarketplace.API`)**: REST Controllers, custom HTTP middleware.

---

## 2. Project Layout: What Has Been Done (Current State)

> [!SUCCESS]
> **Backend (Solid Foundation)**
> - 11 controllers implemented: Auth, Admin, Business, Product, Booking, Order, Review, Favorite, Message, Category, User.
> - Full entity model mapped: User, Business, Product, Order, OrderItem, Payment, Booking, Review, Favorite, Employee, Message, Conversation, Category.
> - JWT auth, AutoMapper, Swagger, and CORS are fully configured.

> [!WARNING]
> **Frontend (Skeleton - ~20% done)**
> - 27 page routes exist, but **22 are empty (0 bytes)**.
> - Only home, login, register, dashboard, and stubs for businesses/business detail have content.
> - API services for Client, Auth, Business, and Category exist.
> - Payment, Review, and Chat services are currently empty.
> - Design system (`globals.css`) and Navbar have been built.

---

## 3. Project Layout: What Is To Be Done (Execution Plan)

### Phase 1: Core Platform (Get It Running)

#### 1A. Backend — Subscriptions & Payments
- **Entities**: Add `Subscription` entity (Tier, Price, Status, Dates).
- **Business Updates**: Add `SubscriptionTier`, `IsVerified`, `CIPCRegistrationNumber`.
- **Payment Gateway**: Integrate Yoco or Payfast for ZAR payments. Add `PaymentController` (checkout, webhooks).

#### 1B. Frontend — Essential Pages
- **Auth**: Themed login and role-selection register page (business owner flow).
- **Public**: Business listings with search/filters, Business profile pages (products, reviews, map).
- **User Dashboard**: Favorites, bookings, messages, account settings.
- **Business Dashboard**: Sidebar layout, overview stats, edit profile, manage services/bookings, handle messages and employees.
- **Admin Dashboard**: Overview stats, user management, analytics, moderation.

#### 1C. Legal
- Terms & Conditions and Privacy Policy (POPIA compliant).

### Phase 2: Enhanced Features (Post-Launch)
- Order tracking with status updates.
- Business page customisation (banners, colors).
- Employee accounts with permission levels.
- CIPC verification workflow.
- Featured placement marketplace.

### Phase 3: Scale & Monetise
- Mobile-responsive PWA.
- Affiliate/referral program.
- Multi-language support (Zulu, Afrikaans, Xhosa).
- Advanced analytics dashboards.

---

## 4. Open Questions & Pending Decisions

> [!IMPORTANT]
> To proceed efficiently with Phase 1, the following decisions are needed:
> 1. **Payment Gateway**: Which do you prefer — **Yoco** (handles card security well) or **Payfast** (older, more established)? (Defaulting to Yoco).
> 2. **Commission Rate**: What percentage cut do you want on product/service transactions? (Standard is 5-10%).
> 3. **CIPC Verification**: Do you want a manual admin approval workflow for business verification, or automated CIPC API integration?
