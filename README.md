# PizzaOps

A full-stack pizza restaurant management system and business simulator designed with scalability, modularity, and future game engine integration in mind.

## Project Objectives

PizzaOps serves two primary purposes:

- Demonstrate full-stack software development, database design, containerization, and software architecture as a portfolio project.
- Establish reusable business logic, data models, and user interfaces for a future 3D pizza shop simulator.

## Intended Technology Stack

| Technology | Purpose |
|---|---|
| Angular | Frontend |
| TypeScript | Application development |
| Angular Material | UI components |
| SCSS | Styling |
| NestJS | Backend REST API |
| PostgreSQL | Database |
| Prisma | ORM and database migrations |
| Docker | Containerization |
| Docker Compose | Local service orchestration |
| GitHub Actions | Continuous integration |
| Jira | Agile project management |

## Workstations

The application will consist of three interconnected workstations sharing a common backend.

| Workstation | Route | Responsibility |
|---|---|---|
| CSR / POS | `/pos` | Customer orders, customization, checkout, and pickup |
| Kitchen Display System | `/kitchen` | Order queue, preparation, and completion |
| Manager | `/manager` | Inventory, purchasing, employees, payroll, and finances |

The POS workstation will serve as the default landing page.

## Architecture

PizzaOps will follow a modular monolithic architecture with separation between presentation, business logic, and data persistence.

Frontend service interfaces and engine-independent data contracts will support future integration with Unreal Engine or Unity.

## MVP Scope

- Point-of-sale system
- Kitchen order display
- Manager dashboard
- Ingredient and inventory management
- Recipes and menu customization
- Supplier purchasing
- Employee management and scheduling
- Simulated payroll
- Revenue, expenses, and profitability
- Simulated restaurant clock
- Containerized local development environment

## MVP Exclusions

- Unreal Engine and Unity integration
- Multiplayer functionality
- Autonomous NPC behavior
- Automated customer generation
- Real-world payment processing
- Authentication and role-based access control
- Payroll taxes and regulatory compliance
- Multiple restaurant locations
- Advanced ingredient spoilage
- WebSocket communication
- Microservices and Kubernetes

## Development Roadmap

1. Foundation and three workstations
2. Backend, database, and Docker
3. Inventory management
4. Recipes, menu, and pricing
5. POS, kitchen, and order fulfillment
6. Suppliers, purchasing, and simulation
7. Employees, scheduling, and payroll
8. Financial reporting and MVP release

Development is managed through Jira using a Scrum workflow.

## Getting Started

## Getting Started

### Prerequisites

- Node.js 26.15.0
- npm 11.21.3
- Git

### Local Development

```bash
git clone https://github.com/pjoyjr/pizza-ops.git
cd pizza-ops/frontend
npm ci
npm start
```

Open http://localhost:4200 in your browser.

### Production Build

```bash
npm run build
```

### Unit Testing

```bash
npm test -- --watch=false
```

### Available Routes

| Route | Workstation |
|---|---|
| `/` | Redirects to `/pos` |
| `/pos` | CSR / Point of Sale |
| `/kitchen` | Kitchen Display System |
| `/manager` | Manager Workstation |

### Current Development Status

Sprint 1 — Application Foundation

- Angular 22 initialized
- Angular Material installed
- Standalone components
- Strict TypeScript and template checking
- Feature-first architecture
- Lazy-loaded workstation routes
- SCSS styling
- Unit testing configured
- Production build verified

The workstation pages currently serve as placeholders. Backend services, database integration, and Docker containerization are planned for Sprint 2.

**Status:** Early development — Sprint 1.

The repository is currently being initialized. Application installation and execution instructions will be added as development progresses.

## License

This project is licensed under the MIT License. See LICENSE for details.