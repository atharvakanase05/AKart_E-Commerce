# AKart – Full-Stack E-commerce Web Application

AKart is a full-stack e-commerce web application developed for shopping everyday products online. It allows users to browse products, view product details, add items to their shopping cart, update quantities, remove items, and place orders through a user-friendly interface.

## Features

- Browse products and view product information.
- Organize and explore products by category.
- Add, update, and remove items from the shopping cart.
- Automatically calculate cart totals.
- User registration and login.
- JWT-based user authentication.
- Protected routes for authenticated users.
- Checkout and order management.

## Technologies Used

- **Python:** Backend programming.
- **Django:** Backend development and application logic.
- **Django REST Framework:** REST API development.
- **React.js:** Interactive frontend development.
- **JavaScript:** Frontend functionality and API integration.
- **HTML5 & CSS3:** Web structure and styling.
- **Tailwind CSS:** Utility-based UI styling.
- **PostgreSQL:** Relational database for storing application data.
- **JWT (JSON Web Token):** Authentication and secure API access.
- **Git & GitHub:** Version control and source code management.
- **Postman & Thunder Client:** API testing and debugging.

## Operations & Concepts

- **CRUD Operations:** Create, Read, Update, and Delete application data.
- **REST APIs:** Communication between frontend and backend using HTTP methods (GET, POST, PUT, PATCH, DELETE).
- **Authentication:** User login and JWT token verification.
- **Authorization:** Restricting access to protected API endpoints.
- **Database Management:** Data handling using Django ORM and PostgreSQL.
- **Cart Management:** Adding products, updating quantities, removing items, and calculating totals.
- **Order Processing:** Handling checkout details and creating customer orders.

## How to Run

### Backend (Django)

```bash
cd backend
python -m venv venv
.\venv\Scripts\Activate
pip install -r requirements.txt
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

### Frontend (React)

```bash
cd frontend
npm install
npm run dev
```

### Application URLs

- **Frontend:** [http://localhost:5173/](http://localhost:5173/)
- **Backend:** [http://127.0.0.1:8000/](http://127.0.0.1:8000/)
- **Django Admin:** [http://127.0.0.1:8000/admin/](http://127.0.0.1:8000/admin/)

## API Testing

Used Postman and Thunder Client to test REST API endpoints, perform CRUD operations, verify authentication, and inspect HTTP responses and status codes.

## Developer

Developed as a practical full-stack project to gain hands-on experience in building web applications, integrating REST APIs, managing databases, and implementing user authentication.
