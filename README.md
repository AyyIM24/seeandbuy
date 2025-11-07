
# C\&B E-Commerce: Full-Stack Shopping Platform

<p align="center">
  <img src="https://github.com/AyyIM24/seeandbuy/blob/main/assets/LOGO%20FINAL.png" alt="C&B E-Commerce Logo" width="200"/>
</p>

![Java](https://img.shields.io/badge/Java-17-DB0000?style=for-the-badge&logo=java&logoColor=white)
![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.x-6DB33F?style=for-the-badge&logo=spring&logoColor=white)
![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![MySQL](https://img.shields.io/badge/MySQL-8.x-4479A1?style=for-the-badge&logo=mysql&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-Auth-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)

<br>
MEMBERS:
<br>
1.DRISHTI PRAMOD MORE
<br>
2.BISHNUPRIYA PRASANNA MOHAPATRA
<br>
3.SAKSHI NAGARAJ PALANKAR
<br>
4.AYYAN IQBAL MUQADAM
<br>
<br>
This platform provides a seamless, end-to-end user journey, from user registration and product browsing to a secure, multi-step checkout. The application features custom-tailored dashboards for both **Customers** and **Administrators**, managed by a secure, role-based REST API.

🚀 Core Features

C\&B E-Commerce is divided into two primary user roles, **Customer** and **Admin**, each with a dedicated and secure experience.

🔑 Authentication & Security

  * **Role-Based Authentication:** Secure, distinct login flows for Customers and Admins.
  * **JWT Security:** Stateless API authentication using JSON Web Tokens to protect user routes and data.
  * **Full User Registration:** A complete registration process for new customers.
  * **Secure "Forgot Password" Flow:** A full, token-based password reset process:
    1.  User requests a password reset.
    2.  The backend generates a unique token and sends a reset link to the user's email.
    3.  The user sets a new password using the secure link.

### 🛍️ Customer Features

  * **Product Catalog:** Browse a full catalog of products, filterable by brand and category.
  * **Pagination:** All category and brand pages are paginated for easy browsing.
  * **Product Details:** View detailed product descriptions, images, and customer reviews.
  * **Wishlist Management:** Add products to a personal wishlist, and remove them.
  * **Shopping Cart:** A persistent shopping cart to add, remove, and manage items.
  * **Coupon Logic:** Apply and remove coupon codes (`WINTER25`) for dynamic price discounts in the cart.
  * **Full Checkout Flow:** A multi-step checkout process to select a shipping address and payment method.
  * **Order Placement:** Securely place an order (e.g., Cash on Delivery).
  * **Order History:** A dedicated dashboard for users to view all their past orders and check their status (e.g., "Pending").

### ⚙️ Admin Features

  * **Admin Dashboard:** A role-protected dashboard, accessible only to users with the 'ADMIN' role.
  * **Product Management (CRUD):**
      * **Read:** View a paginated list of all products in the database.
      * **Create:** Add new products to the store via a dedicated form.
      * **Delete:** Remove products from the store.

-----

## 💻 Tech Stack

This project is built with a modern, decoupled, full-stack architecture.

### **Backend (c-and-b-platform)**

  * **Framework:** Spring Boot 3
  * **Language:** Java 17
  * **Security:** Spring Security 6 (with JWT)
  * **Database:** Spring Data JPA (Hibernate)
  * **Build Tool:** Maven
  * **Validation:** `spring-boot-starter-validation` for API request DTOs.
  * **Code Quality:** Lombok

### **Frontend (c-and-b-frontend)**

  * **Framework:** React 18 (with Create React App)
  * **Routing:** `react-router-dom`
  * **State Management:** React Context API (for `AuthContext`, `WishlistContext`)
  * **Styling:** Custom CSS for all components and layouts.
  * **API Client:** `axios` (or `fetch`) wrapped in a custom `apiService.js`.

### **🗃️ Database**

  * **Relational Database:** MySQL 8

-----

## ⚙️ Setup & Installation

To run this project locally, you will need **two** separate terminals.

**Prerequisites:**

  * JDK 17 (or newer)
  * Apache Maven 3.8 (or newer)
  * Node.js 18 (or newer)
  * A running MySQL 8 server instance

### **1. Backend (Runs on `localhost:8080`)**

1.  **Navigate to the Backend Folder:**
    ```bash
    cd c-and-b-platform 
    ```
2.  **Create Database:**
      * Log into your MySQL server.
      * Create the database: `CREATE DATABASE c_and_b;` (or your chosen db name)
3.  **Configure Credentials:**
      * Open `src/main/resources/application.properties`.
      * Update `spring.datasource.username` and `spring.datasource.password` to match your MySQL user.
4.  **Build the Project:**
    ```bash
    mvn clean install
    ```
5.  **Run the Server:**
    ```bash
    mvn spring-boot:run
    ```
    The backend API will now be running at `http://localhost:8080`.

### **2. Frontend (Runs on `localhost:3000`)**

1.  **Navigate to the Frontend Folder:**
    ```bash
    cd your-frontend-folder-name
    ```
2.  **Install Dependencies:**
    ```bash
    npm install
    ```
3.  **Run the Development Server:**
    ```bash
    npm start
    ```
    The React application will open at `http://localhost:3000`. You can now register and use the site.



## 🤝 Team Roles & Work Division

This project's development can be broken down into four distinct roles, perfect for a team presentation.

### **Role 1: Team Lead (Backend & Database)**

  * **Responsibilities:** Manages the overall project, Git repository, and the core database/security setup.
  * **Key Tasks:**
      * Designing the MySQL database schema (User, Product, Order, Cart, Wishlist).
      * Setting up the Spring Boot project (`pom.xml` dependencies).
      * Implementing the core `User.java` model and `SecurityConfig.java` (JWT, CORS).
      * Managing the main Git branches and merging team contributions.

### **Role 2: Backend Developer (API & Logic)**

  * **Responsibilities:** Builds the API endpoints and the business logic that powers all features.
  * **Key Tasks:**
      * Writing all controllers (`AuthController`, `ProductController`, `OrderController`, `WishlistController`).
      * Writing all services (`ProductService`, `AuthService`, etc.).
      * Implementing the "Forgot Password" token generation and email logic.
      * Handling the complex logic for coupons, cart totals, and order placement.
      * Creating all DTOs (`RegisterRequest`, `LoginRequest`, `ProductResponseDTO`).

### **Role 3: Frontend Developer (UI & Styling)**

  * **Responsibilities:** Implements the application's visual design, layout, and custom styling.
  * **Key Tasks:**
      * Translating UI mockups into React components (e.g., `Header`, `Footer`, `ProductCard`).
      * Writing all custom CSS to create the look and feel of the Home Page, Cart Page, and Checkout.
      * Creating the responsive design for mobile and desktop.
      * Styling all user-facing alerts and notifications.

### **Role 4: Frontend Developer (State & API Integration)**

  * **Responsibilities:** Manages the application's state and connects the UI to the backend API.
  * **Key Tasks:**
      * Building the `apiService.js` to handle all `fetch`/`axios` requests and attach the JWT token.
      * Implementing the `AuthContext.jsx` to manage the user's login state globally.
      * Connecting all forms (Login, Register, Checkout, Add to Cart) to the API service.
      * Implementing the client-side logic for the Wishlist and Cart (updating state).
      * Managing all error handling (e.g., "Login failed," "Coupon invalid") in the UI.

-----

### Keywords

`spring-boot` `react` `java` `mysql` `full-stack` `e-commerce` `mini-project` `jwt` `spring-security` `jpa` `maven` `rest-api` `e-commerce-api`



