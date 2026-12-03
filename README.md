# StockConnect Hub 🚀

A premium ecosystem for business management, point-of-sale (POS), and a unified customer marketplace. StockConnect bridges the gap between store owners and customers with real-time communication, AI insights, and seamless payments.

<<<<<<< HEAD
## 🌟 Modern Gateway

- **Unified Landing Page**: A sophisticated "tech-themed" entry point to navigate between the Business Dashboard (Admin) and the Customer Marketplace.
- **Interactive Tech Background**: Glassmorphism UI with smooth transitions and premium visuals.

## 🏢 Business Admin Dashboard (Store Management)

- **⚡ Smart POS**: Rapid checkout, barcode-ready (simulated), cart management, and automated receipt generation.
- **📦 Advanced Inventory**: Bulk import (CSV/JSON), multi-warehouse support, real-time stock deductions, and low-stock alerts.
- **🔄 Order Fulfillment**: End-to-end management (Confirmed, Shipped, Delivered, Cancelled) with automatic inventory restock upon cancellation.
- **📊 AI-Powered Insights**: Gemini-driven business analytics, revenue forecasting, and an intelligent assistant for strategy.
- **💳 Subscription & Billing**: Tiered plans (Bronze, Silver, Gold) with integrated Paystack payments.
- **📣 Marketing Hub**: Bulk SMS and WhatsApp campaigns powered by Africa's Talking.
- **👥 Customer CRM & Loyalty**: Detailed customer profiles, transaction history, and automated loyalty point tracking.
- **💹 Cash Flow Analytics**: Comprehensive financial reporting with revenue vs. expense visualization.

## 🛍️ Customer Marketplace (Global Platform)
## New & Advanced Features

=======
## New & Advanced Features

>>>>>>> 0251a4088a8d36bfd2818264fc5fca92c554cf87
### Two-Way Business Messaging
- **Customer Chat**: Customers can message businesses directly from the User site.
- **Admin Inbox**: Dedicated "Messages" tab for business owners to view and reply to customer inquiries.
- **Real-time Notifications**: Instant message delivery powered by Socket.io.

### Enhanced Authentication (Premium Flow)
- **Mandatory Email**: All customer accounts now require a verified email address.
- **Dual-Channel OTP**: Users can choose to receive verification codes via **SMS** (Africa's Talking) or **Email**.
- **Resend OTP**: Built-in countdown timer and retry logic for verification codes.
- **Extended Profiles**: Capture customer delivery addresses (Street, City, State) during registration.

### Global Product Visibility
- **Cross-Business Browsing**: Customers can browse products from all registered businesses on a single platform.
- **Intelligent Routing**: Automatic filtering of inventory based on the selected business or global search.

## Core Functionality

- **🌍 Unified Shopping**: Browse and search products across all registered businesses from a single, high-performance interface.
- **💬 Real-time Chat**: Connect directly with business owners for inquiries, pricing, or support via built-in messaging.
- **🔐 Advanced Authentication**: Secure OTP-verified login (SMS/Email), profile management, and multi-factor security.
- **🛒 Seamless Checkout**: Multi-item shopping cart with secure Paystack gateway integration (Card, Transfer, etc.).
- **📋 Personal Portal**: Track orders in real-time, manage "Saved Materials", and configure billing details.
- **🏠 Specialized Browsing**: Exploratory views for Categories, Vendors, and Wholesale opportunities.

## 🛠️ Technical Prowess

- **⚡ High-Performance Architecture**: Built with Vite, React 19, and Express.js.
- **💾 Responsive Data**: Optimized SQLite backend with better-sqlite3 for sub-millisecond local queries.
- **🔌 Real-time Engine**: Socket.io for instant message delivery and live system notifications.
- **🎨 Premium UI/UX**: Custom Vanilla CSS with glassmorphism, Framer Motion animations, and mobile-first responsiveness.
- **🛡️ Secure By Design**: JWT-based authentication, bcrypt hashing, and rate-limited endpoints.

## 🚀 Tech Stack

### Frontend & CustomerWeb

- **React 19** / **TypeScript**
- **Vite** (Build Tool)
- **Tailwind CSS** & **Vanilla CSS**
- **Framer Motion** (Animations)
- **TanStack Query** (Data Fetching)
- **Lucide React** (Icons)
- **Recharts** (Analytics Visualization)

### Backend

- **Node.js** & **Express.js**
- **Better SQLite3** (Database)
- **Google Gemini SDK** (AI Features)
- **Africa's Talking SDK** (SMS/Messaging)
- **Socket.io** (Real-time Messaging)
- **Paystack API** (Payment Integration)

## 🏁 Getting Started

### Prerequisites

- **Node.js** (v18 or higher)
- **npm** or **yarn**
- **Gemini API Key** (for insights)
- **Africa's Talking Credentials** (for SMS)

### Installation

1. **Clone & Install**:

   ```bash
   git clone <repository-url>
   npm install
   ```

2. **Environment Configuration**:

   Create a `.env` file in the **root** folder:

   ```env
   GEMINI_API_KEY=your_key_here
   AFRICASTALKING_USERNAME=sandbox
   AFRICASTALKING_API_KEY=your_at_key
   JWT_SECRET=your_secret_key
   PORT=5000
   ```

3. **Running the Platform**:

   Use the root scripts for unified access:

   ```bash
   npm run dev:backend   # Start API
   npm run dev:frontend  # Start Admin Dashboard (Port 3000)
   npm run dev:customer  # Start Customer Shop (Port 5173)
   npm run dev:landing   # Start Gateway Page (Port 4000)
   ```

## 📂 Project Structure

```markdown
├── Backend/                 # Express API (Services, Real-time, DB)
├── Frontend/                # Admin Dashboard (POS, Analytics, Inventory)
├── CustomerWeb/             # Marketplace (Shopping, Chat, Profile)
├── Landing/                 # Gateway Page (Tech-themed Portal)
├── package.json             # Root workspace scripts
└── README.md                # Full documentation
```

## 📜 License

MIT License - Developed with ❤️ for StockConnect.

- `npm run lint` - Run TypeScript type checking

## License

MIT License
