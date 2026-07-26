# 🏙️ CivicFlow — Smart City Governance Platform

**A comprehensive digital governance platform connecting citizens with local government for transparent, accountable, and efficient civic services in Bahawalpur, Pakistan.**

![Status](https://img.shields.io/badge/status-active-success)
![License](https://img.shields.io/badge/license-MIT-blue)
![Next.js](https://img.shields.io/badge/Next.js-16-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)

---

## 📋 Table of Contents

- [About](#-about)
- [Features](#-features)
- [Screenshots](#-screenshots)
- [Tech Stack](#️-tech-stack)
- [Installation](#-installation)
- [Usage](#-usage)
- [Project Structure](#-project-structure)
- [User Roles](#-user-roles)
- [Contributing](#-contributing)
- [License](#-license)
- [Contact](#-contact)

---

## 🧭 About

**CivicFlow** is a modern smart city governance platform designed to bridge the gap between citizens and local government. Starting with **Bahawalpur** as our pilot city, the platform enables residents to:

- 📍 Report civic issues in real-time with photos and GPS location
- 🔄 Track the status of their reports from submission to resolution
- 🗺️ Visualize city-wide issues through an interactive map
- 🤝 Engage with local government transparently

Our vision is to create a transparent, efficient, and citizen-centric governance system where **every voice matters and every issue finds resolution.** The platform is designed to scale across Pakistan.

---

## ✨ Features

### Core Functionality

| Feature | Description |
|---|---|
| 📱 **Easy Issue Reporting** | Report civic problems with photos and GPS location in seconds |
| 👁️ **Real-time Tracking** | Track the status of reported issues from submission to resolution |
| 🗺️ **Interactive City Map** | Visualize issues across the city with our interactive mapping system |
| 👥 **Multi-Role Dashboards** | Dedicated dashboards for citizens, officials, contractors, and administration |
| 📊 **Analytics & Insights** | Data-driven decision making with comprehensive analytics and reports |
| 💬 **Citizen Engagement** | Bridge the gap between citizens and government with transparent communication |

### User Features

- User authentication and role-based access control
- Real-time notifications and updates
- Issue categorization and prioritization
- Progress tracking with timeline
- Photo documentation and verification
- Performance analytics and reporting

---

## 📸 Screenshots

### Landing Page
Main landing page showcasing the platform's mission and key features.

![Landing Page](./images/1.png)

### Vision & Features
Platform vision and core features overview.

![Vision & Features](./images/2.png)

### How It Works
Simple 4-step process for reporting and resolving civic issues.

![How It Works](./images/3.png)

### Platform Statistics
Real-time platform statistics and impact metrics.

![Platform Statistics](./images/4.png)

### Login Page
Secure authentication with demo account access.

![Login Page](./images/5.png)

### Call to Action
Footer with quick links and contact information.

![Call to Action](./images/6.png)

### Interactive City Map
Explore issues city-wide with the interactive Leaflet-powered map.

![Interactive City Map](./images/7.png)

### Citizen Dashboard
Track submitted reports and view real-time status updates.

![Citizen Dashboard](./images/8.png)

### Analytics & Insights
Data-driven analytics view for officials and administrators.

![Analytics](./images/9.png)

### Official / Mayor Dashboard
City-wide performance overview and department tracking.

![Official Dashboard](./images/10.png)

---

## 🛠️ Tech Stack

**Frontend**
- [Next.js 16](https://nextjs.org/) — React framework with App Router
- [TypeScript 5](https://www.typescriptlang.org/) — Type-safe JavaScript
- [Tailwind CSS 4](https://tailwindcss.com/) — Utility-first CSS framework
- [Framer Motion](https://www.framer.com/motion/) — Animation library
- [Lucide React](https://lucide.dev/) — Icon library
- [Radix UI](https://www.radix-ui.com/) — Accessible component primitives

**Mapping & Visualization**
- [Leaflet](https://leafletjs.com/) — Interactive maps
- [React Leaflet](https://react-leaflet.js.org/) — React components for Leaflet
- [Recharts](https://recharts.org/) — Chart library

**Development Tools**
- ESLint — Code linting
- Prettier — Code formatting
- npm — Package manager

---

## 📦 Installation

### Prerequisites
- Node.js 20.18.1 or higher
- npm or yarn package manager

### Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/civicflow.git
   cd civicflow
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**

   Create a `.env.local` file in the root directory:
   ```env
   # Add your environment variables here
   NEXT_PUBLIC_MAPBOX_TOKEN=your_mapbox_token
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**

   Navigate to [http://localhost:3000](http://localhost:3000) to see the application.

---

## 🚀 Usage

### For Citizens

1. Create an account or use demo credentials
2. **Report Issues**: Click "Report Issue" and provide:
   - Issue category (garbage, roads, sewerage, etc.)
   - Description and photos
   - GPS location (auto-detected)
3. **Track Progress**: Monitor your reports in the citizen dashboard
4. **View Map**: Explore city-wide issues on the interactive map

### For Officials

1. Login with official credentials
2. **Verify Issues**: Review and categorize citizen reports
3. **Assign Tasks**: Delegate issues to appropriate contractors
4. **Monitor Progress**: Track resolution timelines

### Demo Accounts

| Role | Credentials |
|---|---|
| Admin | `admin@civicflow.pk` / `admin123` |
| Citizen | Create a new account |

---

## 📁 Project Structure

```
civicflow/
├── app/                          # Next.js App Router
│   ├── analytics/               # Analytics page
│   ├── auth/                    # Authentication pages
│   ├── dashboard/               # User dashboards
│   │   ├── citizen/            # Citizen dashboard
│   │   ├── contractor/         # Contractor dashboard
│   │   ├── mayor/              # Mayor dashboard
│   │   ├── street-rep/         # Street representative
│   │   └── uc/                 # Union Council dashboard
│   ├── map/                     # Interactive city map
│   ├── about/                   # About page
│   ├── privacy/                 # Privacy policy
│   ├── terms/                   # Terms of service
│   └── page.tsx                 # Landing page
├── components/                   # Reusable components
│   ├── layout/                  # Layout components
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   └── DashboardLayout.tsx
│   └── ui/                      # UI components
│       ├── Card.tsx
│       ├── Badge.tsx
│       ├── Button.tsx
│       └── ...
├── features/                     # Feature-based components
│   ├── landing/                 # Landing page features
│   └── map/                     # Map-related features
├── lib/                          # Utilities and helpers
│   ├── auth.ts                  # Authentication utilities
│   ├── utils.ts                 # General utilities
│   └── store.ts                 # State management
├── data/                         # Mock data
│   └── mockData.ts
├── types/                        # TypeScript types
│   └── index.ts
├── public/                       # Static assets
│   └── images/                  # Image assets
└── images/                       # Screenshots for README
```

---

## 👥 User Roles

### Citizen
- Report civic issues
- Track report status
- View city map
- Receive notifications

### Street Representative
- Verify citizen reports
- Categorize issues
- Monitor street-level issues

### Union Council Officer
- Assign tasks to contractors
- Oversee ward operations
- Manage multiple streets

### Contractor
- Receive assigned tasks
- Update issue status
- Upload resolution proof
- Manage work calendar

### Mayor
- View city-wide analytics
- Monitor department performance
- Track budget allocation
- Generate reports

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Development Guidelines

- Follow ESLint and Prettier configurations
- Write meaningful commit messages
- Add tests for new features
- Update documentation as needed

---

## 📄 License

This project is licensed under the MIT License — see the [LICENSE](./LICENSE) file for details.

---

## 📞 Contact

**CivicFlow Team**

- 📧 Email: [info@civicflow.pk](mailto:info@civicflow.pk)
- ☎️ Phone: +92 62 9255001
- 📍 Address: City Municipal Corporation, Bahawalpur, Punjab, Pakistan
- 🌐 Website: [www.civicflow.pk](https://www.civicflow.pk)

---

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- Tailwind CSS for the utility-first CSS framework
- Leaflet for the interactive mapping
- All contributors and supporters of this project

---

<p align="center">Built with ❤️ for a smarter Bahawalpur</p># civicflow-platform
