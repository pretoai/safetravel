# Preto.ai - Safety Companion for Solo Female Travelers

Preto.ai is a comprehensive safety companion application designed to empower solo female travelers with location-based safety insights, curated recommendations, and real-time alerts.

## Project Overview

This repository contains both the frontend and backend components of the Preto.ai application:

- **Frontend**: React-based user interface with TypeScript and modern UI libraries
- **Backend**: Django REST Framework API with PostgreSQL and WebSocket support

## Key Features

- **Safety Intelligence**: Location-specific safety metrics, trends, and sentiment analysis
- **Curated Recommendations**: Female-friendly accommodations, activities, and transportation options
- **Real-Time Alerts**: Location-based safety notifications and emergency assistance
- **Personalized Experience**: User profiles with customizable safety preferences
- **Community Insights**: Authentic reviews and tips from female travelers

## Repository Structure

```
safetravel/
├── frontend/           # React frontend application
├── backend/            # Django REST Framework backend
├── attached_assets/    # Project assets and documentation
└── docs/               # Additional documentation
```

## Getting Started

### Prerequisites

- Node.js (v18+)
- Python 3.10+
- PostgreSQL
- Redis (for WebSockets and task queue)
- Yarn package manager

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   yarn install
   ```

3. Set up environment variables (create a `.env` file):
   ```
   VITE_API_URL=http://localhost:8000/api
   VITE_WS_URL=ws://localhost:8000/ws
   ```

4. Start the development server:
   ```bash
   yarn dev
   ```

5. Access the frontend at `http://localhost:5173`

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Create and activate a virtual environment:
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

4. Set up environment variables (create a `.env` file):
   ```
   DB_NAME=preto_db
   DB_USER=postgres
   DB_PASSWORD=postgres
   DB_HOST=localhost
   DB_PORT=5432
   SECRET_KEY=your-secret-key
   DEBUG=True
   ```

5. Create the database:
   ```bash
   createdb preto_db
   ```

6. Run migrations:
   ```bash
   python manage.py migrate
   ```

7. Create a superuser:
   ```bash
   python manage.py createsuperuser
   ```

8. Run the development server:
   ```bash
   python manage.py runserver
   ```

9. Access the backend API at `http://localhost:8000/api/`
   
## Development Workflow

### Frontend Development

- Components follow a functional approach with React hooks
- Styling uses Tailwind CSS with Shadcn UI components
- State management through React Context and React Query
- TypeScript is used throughout for type safety

For detailed frontend guidelines, see the [Frontend README](frontend/README.md).

### Backend Development

- Django apps are organized by feature domain
- API endpoints follow RESTful design principles
- PostgreSQL is used for data persistence
- WebSockets enable real-time alerts

For detailed backend guidelines, see the [Backend README](backend/README.md).

## Testing

- Frontend: Component tests with React Testing Library
- Backend: Unit and integration tests with Django's test framework

## Deployment

The application is configured for deployment to:

- Frontend: Vercel or Netlify
- Backend: AWS, Google Cloud, or similar services with Docker support

Detailed deployment instructions are available in the deployment documentation.

## Contributing

1. Create a feature branch from `main`
2. Implement your changes with appropriate tests
3. Submit a pull request with a clear description of changes
4. Ensure CI checks pass before requesting review

## License

[License information] 