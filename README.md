# Authentication Application

A Next.js-based authentication system with login, profile management, and token-based access control.

## Features

- User authentication with username and password validation
- JWT-like token-based authorization
- Secure token storage in browser localStorage
- Protected profile page with token verification
- Automatic redirection for unauthenticated users
- User logout functionality
- Comprehensive error handling and validation
- Full test coverage with Jest

## Prerequisites

- Node.js 18 or higher
- npm, yarn, or pnpm package manager

## Installation

1. Clone the repository and navigate to the project directory:

```bash
cd interview-test
```

2. Install dependencies:

```bash
npm install
```

## Environment Configuration

Create a `.env` file in the root directory with the following variables:

```env
USER_NAME=
USER_EMAIL=
USER_ROLE=
USER_JOINED_AT=
VALID_USERNAME=
VALID_PASSWORD=
AUTH_TOKEN=
VALID_TOKEN=
NEXT_PUBLIC_TOKEN_KEY=
```

For reference, see `.env.example` file in the project root.

### Environment Variables Explanation

- `USER_NAME`, `USER_EMAIL`, `USER_ROLE`, `USER_JOINED_AT`: Hardcoded user profile data returned by the profile endpoint
- `VALID_USERNAME`, `VALID_PASSWORD`: Credentials for login authentication
- `AUTH_TOKEN`: Token returned upon successful login
- `VALID_TOKEN`: Token expected in authorization headers for profile access
- `NEXT_PUBLIC_TOKEN_KEY`: Key name for storing token in browser localStorage

## Running the Development Server

Start the development server:

```bash
npm run dev
```

The application will be available at [http://localhost:3000](http://localhost:3000).

## Running Tests

Execute the test suite:

```bash
npm run test
```

Run tests in watch mode:

```bash
npm run test:watch
```

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── login/           # Login endpoint
│   │   └── profile/         # Profile endpoint
│   ├── components/
│   │   ├── layout/          # Layout components (AuthCard)
│   │   └── ui/              # UI components (Button, InputField)
│   ├── auth/
│   │   └── types.ts         # Authentication type definitions
│   ├── hooks/
│   │   └── useAuth.ts       # Authentication hook
│   ├── lib/
│   │   └── token.ts         # Token storage utilities
│   ├── profile/             # Profile page
│   └── page.tsx             # Login page
```

## Key Implementation Details

### Login Flow

1. User enters credentials on the login page
2. Form validates username and password
3. POST request sent to `/api/login` endpoint
4. On success, token is saved to localStorage and user is redirected to `/profile`
5. On failure, error message is displayed and localStorage is cleared

### Protected Routes

- The `/profile` route requires a valid token
- Invalid or missing tokens trigger automatic redirection to login page
- Token is read from localStorage on page load

### Token Management

- Token is stored in browser localStorage using the key specified in `NEXT_PUBLIC_TOKEN_KEY`
- Token is cleared from storage on logout or authentication failure
- `useAuth` hook manages authentication state and provides logout functionality

### Error Handling

- Invalid credentials return appropriate error messages
- Network errors are caught and displayed to the user
- Missing fields in form submission are validated before sending request
- Error responses do not contain sensitive token information

## Usage

### Login

1. Navigate to the home page
2. Enter credentials (default: admin/password)
3. Submit the form
4. On successful login, you will be redirected to `/profile`

### View Profile

Once logged in, the profile page displays:
- User name
- User email
- User role
- Join date

### Logout

Click the logout button on the profile page to clear the token and return to login.

## Technology Stack

- Next.js 14 with App Router
- TypeScript
- React Hooks for state management
- Jest and React Testing Library for testing
- CSS Modules for styling

## Learn More

For more information on the technologies used:

- [Next.js Documentation](https://nextjs.org/docs)
- [Next.js Learn Tutorial](https://nextjs.org/learn)
- [React Documentation](https://react.dev)
- [TypeScript Documentation](https://www.typescriptlang.org/docs)
