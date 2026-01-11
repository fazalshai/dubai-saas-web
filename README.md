# 🚀 Dubai Eats: Hyperlocal SaaS Ordering Platform

![Platform Preview](public/demo-preview.png)

> **Status:** MVP (Production Ready)  
> **Tech Stack:** Next.js 14 (React), C# .NET 8 Core, WebAPI, Tailwind CSS.  
> **Architecture:** Microservices-ready, Decoupled Frontend/Backend.

## 🌟 The Innovation
Unlike traditional food delivery apps that charge restaurants **30% commission**, Dubai Eats is a decentralized **Direct-to-Consumer (DTC)** engine. 

It empowers local businesses (Cafeterias, SME F&B) to:
1.  **Own their data** (No aggregator lock-in).
2.  **Eliminate fees** (100% profit retention).
3.  **Automate Orders** directly to WhatsApp (Zero-cost infrastructure).

## 🛠️ Technical Engineering
* **Frontend:** Built with **Next.js (App Router)** for Server-Side Rendering (SSR) and SEO optimization. Implements a "Smart Fallback" strategy to degrade gracefully to Demo Mode if the API is unreachable.
* **Backend:** Powered by **C# .NET 8 Core**. Uses a high-performance Minimal API architecture for sub-10ms response times.
* **Integration:** Seamless integration with **WhatsApp Business API** logic for order fulfillment.

## 🚀 How to Run
### 1. The Engine (.NET Core)
```bash
cd DubaiSaaS.API
dotnet run
# Listening on Port 5150
```

### 2. The Interface (Next.js)
```bash
cd dubai-saas-web
npm run dev
# Running on localhost:3000
```

---
*Engineered by [Fazal Shaik](https://github.com/fazalshai)*
