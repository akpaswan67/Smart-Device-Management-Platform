
# Curvvtech Backend

This repository contains the backend system for a simplified Smart Device Management Platform, built with Node.js, Express, and MongoDB. It provides RESTful APIs for device management, logging, and user authentication.

## Features

- User authentication (signup, login)
- Device registration and management
- Device log collection and retrieval
- Role-based access control
- Automated deactivation of stale devices

## Technologies Used

- Node.js
- Express.js
- MongoDB (via Mongoose)
- TypeScript
- JWT for authentication
- Joi for validation
- Winston for logging
- Jest for testing
- Docker & Docker Compose for containerization

## Setup Instructions

Follow these steps to get the project up and running on your local machine.

### Prerequisites

- Docker and Docker Compose (recommended)
- Node.js (v14 or higher) and npm (if not using Docker)

### Using Docker Compose (Recommended)

1.  **Clone the repository:**

	```bash
	git clone https://github.com/akpaswan67/Smart-Device-Management-Platform.git
	cd Smart-Device-Management-Platform
	```

2.  **Create a `.env` file:**

	Create a file named `.env` in the `Smart-Device-Management-Platform` directory and add the following environment variables. Replace placeholders with your actual values:

	```env
	PORT=4000
	MONGO_URI=mongodb://localhost:27017/curvvtech
	JWT_SECRET=your_jwt_secret_key
	RATE_LIMIT_PER_MIN=100
	```

3.  **Build and run the Docker containers:**

	```bash
	docker-compose up --build
	```

	This will build the Docker images for the backend and MongoDB, and start the services. The backend will be accessible at `http://localhost:4000` (or your specified PORT).

### Manual Setup (Without Docker)

1.  **Clone the repository:**

	```bash
	git clone https://github.com/akpaswan67/Smart-Device-Management-Platform.git
	cd Smart-Device-Management-Platform
	```

2.  **Install dependencies:**

	```bash
	npm install
	```

3.  **Create a `.env` file:**

	Create a file named `.env` in the `Smart-Device-Management-Platform` directory and add the following environment variables. Replace placeholders with your actual values:

	```env
	PORT=4000
	MONGO_URI=mongodb://localhost:27017/curvvtech
	JWT_SECRET=your_jwt_secret_key
	RATE_LIMIT_PER_MIN=100
	```

4.  **Start MongoDB:**

	Ensure you have a MongoDB instance running locally, accessible at `mongodb://localhost:27017` (or adjust `MONGO_URI` accordingly).

5.  **Run the application:**

	```bash
	npm start
	```

	The application will start on the specified port.

## API Endpoints

The API provides the following endpoints:

### Authentication

-   `POST /auth/signup` - Register a new user
-   `POST /auth/login` - Log in a user and get JWT token

### Devices

-   `POST /devices` - Creates a new device.
-   `GET /devices` - Get all devices
-   `GET /devices/:id` - Get a single device by ID 
-   `PUT /devices/:id` - Updates an existing device by ID.
-   `DELETE /devices/:id` - Deletes a device by ID.
### Heartbeat:
-   `POST /devices/:id/heartbeat` - Records a heartbeat for a device.

### Device Logs & Analytics:

-   `POST /devices/:id/logs` - Creates a new log entry for a device.
-   `GET /devices/:id/logs` - Get Lists log entries for a device.
-   `GET /devices/:id/usage` -  Retrieves usage data for a device.

## Running Tests

To run the automated tests for the backend, use the following command:

```bash
npm test
```

This will execute all tests located in the `tests/` directory.

