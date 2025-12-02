# Login Backend

This is a backend application for a React Native login system. It provides authentication functionalities such as user registration and login.

## Project Structure

```
login-backend
├── src
│   ├── app.ts
│   ├── controllers
│   │   └── authController.ts
│   ├── routes
│   │   └── authRoutes.ts
│   ├── models
│   │   └── userModel.ts
│   ├── config
│   │   └── database.ts
│   └── types
│       └── index.ts
├── package.json
├── tsconfig.json
└── README.md
```

## Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   ```

2. Navigate to the project directory:
   ```
   cd login-backend
   ```

3. Install the dependencies:
   ```
   npm install
   ```

## Configuration

Before running the application, ensure that you have set up your database connection in `src/config/database.ts`. You may need to install additional database drivers depending on your choice of database.

## Running the Application

To start the server, run:
```
npm start
```

The application will be available at `http://localhost:3000`.

## API Endpoints

- **POST /api/auth/register**: Register a new user.
- **POST /api/auth/login**: Log in an existing user.

## License

This project is licensed under the MIT License.