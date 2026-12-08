
# Optimum Agency Electronics

**A modern electronics storefront and inventory management demonstration.**

[![Live Website](https://img.shields.io/badge/Live%20Website-GitHub%20Pages-2563eb?style=for-the-badge)](https://samski-98.github.io/Optimum-agency-electronics-website/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E?style=flat&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Hosting](https://img.shields.io/badge/Hosting-GitHub%20Pages-222222?style=flat&logo=github&logoColor=white)](https://pages.github.com/)

---

## 1. Project Overview

Optimum Agency Electronics is a web-based electronics storefront developed to provide customers with an organized shopping experience while giving store administrators a basic interface for managing products, inventory, homepage content and promotional offers.

The project combines a customer-facing storefront with an owner dashboard.

The storefront allows visitors to browse available products, search the catalogue, view individual product details, add products to a shopping cart and proceed through a demonstration checkout experience.

The administration interface provides tools for managing product information, recording inventory changes, configuring homepage content and creating promotional offers.

The application is built using HTML5, CSS3 and vanilla JavaScript. It currently uses browser local storage for data persistence and is hosted as a static website through GitHub Pages.

**Live website:**  
https://samski-98.github.io/Optimum-agency-electronics-website/

**Repository:**  
https://github.com/samski-98/Optimum-agency-electronics-website

---

## 2. Project Objectives

The main objectives of the project are to:

- Develop a professional and accessible electronics storefront.
- Organize products into a searchable catalogue.
- Provide customers with a functional shopping-cart experience.
- Implement a product and inventory management interface.
- Allow administrators to manage homepage slides and featured products.
- Provide promotional pricing and discount management.
- Apply modular JavaScript to separate application responsibilities.
- Practise collaborative software development using Git and GitHub.
- Deploy a static frontend using GitHub Pages.

---

## 3. Features

### 3.1 Customer Storefront

The customer-facing website includes:

| Feature | Description |
|---|---|
| Homepage | Store introduction, promotional slideshow and featured products. |
| Product catalogue | Displays available electronics and accessories. |
| Product search | Allows customers to search for products. |
| Category filtering | Filters products according to their categories. |
| Product details | Displays information about individual products. |
| Shopping cart | Allows customers to add and manage selected products. |
| Checkout | Provides a demonstration checkout interface. |
| About page | Presents information about the business. |
| Contact section | Provides business contact information and a contact interface. |

### 3.2 Owner Dashboard

The administration interface provides the following functionality:

- Product creation and management.
- Inventory information and stock tracking.
- Recording inventory changes.
- Monitoring confirmed and unconfirmed stock quantities.
- Monitoring low-stock products.
- Homepage slideshow management.
- Featured product selection.
- Promotional offer creation and management.
- Promotion activation and deactivation.
- Promotion deletion.

**Dashboard URL:**

https://samski-98.github.io/Optimum-agency-electronics-website/dashboard.html

The dashboard currently uses demonstration authentication and must not be treated as a secure production administration system.

### 3.3 Promotion Management

The promotion system supports several promotional types:

- Percentage discounts.
- Fixed-amount discounts.
- Fixed promotional prices.
- Buy-X-get-Y-free offers.

Promotions can be associated with selected products or product categories and configured with start and end dates.

The promotion engine also checks promotion activity and prevents discount stacking.

---

## 4. Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Page structure and semantic markup. |
| CSS3 | Layout, styling and responsive presentation. |
| Vanilla JavaScript | Application logic and user interactions. |
| Browser localStorage | Local persistence of application data. |
| Git | Version control. |
| GitHub | Source-code hosting and collaboration. |
| GitHub Pages | Static website deployment. |
| Python HTTP Server | Local development and browser testing. |

### External Dependencies

The current frontend does not require a Node.js backend or a package installation process to run locally.

It uses standard browser technologies and JavaScript files loaded directly by the HTML pages.

---

## 5. Project Structure

The repository is organized into HTML pages, stylesheets, JavaScript modules and image assets.

```text
Optimum-agency-electronics-website/
│
├── index.html
├── products.html
├── product.html
├── cart.html
├── payment.html
├── about.html
├── dashboard.html
├── 404.html
│
├── favicon.svg
├── logo.svg
│
├── css/
│   ├── base.css
│   ├── theme.css
│   ├── home.css
│   ├── products.css
│   ├── payment.css
│   ├── about.css
│   └── dashboard.css
│
├── js/
│   ├── layout.js
│   ├── home.js
│   ├── homepage.js
│   ├── homepage-dashboard.js
│   ├── products.js
│   ├── products-page.js
│   ├── cart.js
│   ├── payment.js
│   ├── dashboard.js
│   ├── promotions.js
│   └── promotions-dashboard.js
│
└── images/
    └── [Product and website images]
```

### Important Files

| File | Responsibility |
|---|---|
| `index.html` | Main storefront homepage. |
| `products.html` | Product catalogue interface. |
| `product.html` | Individual product details. |
| `cart.html` | Shopping cart interface. |
| `payment.html` | Checkout interface. |
| `dashboard.html` | Owner administration interface. |
| `js/products.js` | Product inventory and product data operations. |
| `js/products-page.js` | Catalogue rendering, search, filtering and pagination. |
| `js/cart.js` | Shopping cart operations. |
| `js/payment.js` | Checkout and payment demonstration logic. |
| `js/promotions.js` | Promotion calculations and business rules. |
| `js/promotions-dashboard.js` | Promotion administration. |
| `js/dashboard.js` | Dashboard functionality and inventory management. |
| `js/homepage.js` | Homepage slideshow and featured product rendering. |
| `js/homepage-dashboard.js` | Homepage content administration. |
| `js/layout.js` | Shared website layout components. |

---

## 6. Getting Started

### Prerequisites

To work on this project locally, you need:

- Git.
- A modern web browser.
- Python 3 or another local static HTTP server.
- A code editor such as Visual Studio Code.

No database installation or package manager is currently required.

### 6.1 Clone the Repository

```bash
git clone https://github.com/samski-98/Optimum-agency-electronics-website.git
```

Navigate into the project directory:

```bash
cd Optimum-agency-electronics-website
```

### 6.2 Open in Visual Studio Code

```bash
code .
```

### 6.3 Start the Local Development Server

Run:

```bash
python3 -m http.server 8000
```

Open the website in your browser:

http://localhost:8000

To access specific pages:

| Page | Local URL |
|---|---|
| Homepage | http://localhost:8000/index.html |
| Products | http://localhost:8000/products.html |
| Product details | http://localhost:8000/product.html |
| Shopping cart | http://localhost:8000/cart.html |
| Checkout | http://localhost:8000/payment.html |
| About | http://localhost:8000/about.html |
| Dashboard | http://localhost:8000/dashboard.html |

Stop the development server using `Ctrl + C`.

---

## 7. Application Architecture

The application follows a client-side architecture.

HTML provides the structure of each page, CSS controls presentation, and JavaScript handles application behaviour and data operations.

### 7.1 Product Management

Product information is maintained through the inventory functionality in `js/products.js`.

The catalogue interface obtains product information and dynamically generates product cards.

This separates the product data from the visual presentation.

### 7.2 Shopping Cart

The shopping cart is managed through `js/cart.js`.

Its responsibilities include:

- Adding products.
- Maintaining cart quantities.
- Updating cart contents.
- Calculating cart totals.
- Making cart information available to the checkout interface.

### 7.3 Promotion Engine

The promotion engine is implemented in `js/promotions.js`.

It evaluates applicable promotional offers and calculates discounts based on promotion rules.

The administration interface is implemented separately in `js/promotions-dashboard.js`.

### 7.4 Homepage Management

Homepage content is managed through:

- `js/homepage.js`
- `js/homepage-dashboard.js`

The system supports homepage slideshow management and featured product selection.

### 7.5 Data Persistence

The current application uses the browser's `localStorage` API to retain certain application data.

Important storage keys include:

| Storage key | Purpose |
|---|---|
| `oae_inventory_v1` | Product inventory. |
| `oae_promotions_v1` | Promotional offers. |
| `oae_homepage_slides_v1` | Homepage slideshow configuration. |
| `oae_featured_products_v1` | Featured product selections. |
| `oae_demo_owner_session` | Demonstration dashboard session. |

Because the application uses browser storage, saved changes are not automatically synchronized between different devices or browsers.

---

## 8. Deployment

The project is hosted using GitHub Pages.

### Deployment Configuration

The repository is configured to deploy from:

- Source: Deploy from a branch.
- Branch: `main`.
- Folder: `/ (root)`.

### Live Deployment

https://samski-98.github.io/Optimum-agency-electronics-website/

### Updating the Website

After making changes and testing them locally, use Git to commit and push your updates.

Example:

```bash
git status

git add .

git commit -m "Describe your changes"

git push
```

For collaborative development, use a feature branch and submit a pull request into `main` rather than pushing directly to the protected main branch.

GitHub Pages will publish changes after the deployment workflow completes.

---

## 9. Security and Current Limitations

**Important: This project is currently a frontend demonstration, not a production-ready e-commerce platform.**

The following limitations must be addressed before handling real customer information, orders or payments.

### 9.1 Demonstration Authentication

The dashboard currently uses frontend-only authentication.

Client-side authentication cannot securely protect administrative functionality because browser code and stored data can be inspected or modified by visitors.

A production implementation requires server-side authentication and authorization.

### 9.2 Local Data Storage

Browser localStorage is not a shared database.

Different customers and administrators do not automatically share product, stock or promotion changes.

A production implementation requires a centralized backend and database.

### 9.3 Payment Processing

The checkout interface is a demonstration.

Real payment processing requires a secure payment provider integration and server-side verification of payment results.

Never treat a browser-generated payment success message as proof of payment.

### 9.4 Contact Form

The contact interface does not currently provide a fully integrated server-side message-processing service.

A backend or trusted form-processing provider is required for production use.

### 9.5 Image Storage

Product images currently rely on browser-side storage when uploaded through the dashboard.

A production implementation should use centralized image storage with appropriate validation and access controls.

### 9.6 Additional Production Requirements

Before commercial deployment, the system should include:

- Secure authentication and role-based authorization.
- Server-side input validation.
- Centralized inventory management.
- Database backups and recovery procedures.
- Secure order processing.
- Payment verification.
- Server-side logging and monitoring.
- Appropriate privacy and data-protection controls.
- Functional, integration and security testing.

---

## 10. Future Development Roadmap

The following improvements are potential future development milestones.

| Priority | Improvement |
|---|---|
| Critical | Build a backend API. |
| Critical | Integrate a centralized database. |
| Critical | Implement secure administrator authentication. |
| Critical | Implement real order processing. |
| Critical | Integrate a supported payment provider. |
| High | Implement centralized image storage. |
| High | Add customer accounts and order history. |
| High | Add automated backups and audit logging. |
| High | Implement automated testing. |
| Medium | Add sales reporting and analytics. |
| Medium | Add customer notifications. |
| Optional | Configure a custom domain. |

A potential future backend architecture could use Node.js, Express and PostgreSQL. This is a proposed direction, not part of the current implementation.

---

## 11. Version Control and Collaboration

The project uses Git for version control and GitHub for repository management.

The development branch used during the integration phase was:

```text
fix/site-integration
```

The completed integration was merged into:

```text
main
```

### Recommended Workflow

1. Create a feature branch.
2. Implement the required changes.
3. Test the changes locally.
4. Review the modified files.
5. Commit the changes with descriptive messages.
6. Push the feature branch.
7. Open a pull request.
8. Review and merge the pull request.
9. Verify the GitHub Pages deployment.

Example:

```bash
git checkout -b feature/new-functionality

# Make and test your changes.

git add .

git commit -m "Add new functionality"

git push -u origin feature/new-functionality
```

Then create a pull request targeting `main`.

---

## 12. Contributing

Contributions and improvements should follow the existing project structure.

When modifying the application:

- Keep HTML, CSS and JavaScript responsibilities separated.
- Use descriptive file and variable names.
- Avoid unnecessary duplication.
- Preserve existing application functionality.
- Test changes across the affected pages.
- Validate JavaScript syntax before committing.
- Keep commits focused and descriptive.
- Document significant architectural changes.

---

## 13. Project Status

**Current status: Frontend demonstration deployed.**

The core storefront, product catalogue, shopping cart interface, checkout interface, owner dashboard, homepage management and promotion management have been implemented.

The project is suitable for frontend demonstration and continued development.

It is not yet suitable for processing real commercial transactions or storing sensitive business information.

---

## 14. License

No open-source license has currently been specified for this repository.

Unless a license is added, the project should not be assumed to grant permission for others to reuse, redistribute or modify its code.

---

## 15. Acknowledgements

Developed as part of the Optimum Agency Electronics website project.

**Repository:** [samski-98/Optimum-agency-electronics-website](https://github.com/samski-98/Optimum-agency-electronics-website)

**Live Website:** [Optimum Agency Electronics](https://samski-98.github.io/Optimum-agency-electronics-website/)

---

*Optimum Agency Electronics — Technology, Accessibility and Better Shopping Experiences.*
