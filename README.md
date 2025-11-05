# Seminar Management System - Full Stack Database Admin

A complete full-stack web application for managing PostgreSQL databases with a focus on the seminar management schema. Built with Spring Boot (Java) backend and Next.js (React) frontend.

## 🏗️ Architecture

- **Backend**: Spring Boot 3.2 with Java 17+, pure JDBC (no JPA/Hibernate)
- **Frontend**: Next.js 14 with React 18, TypeScript, TailwindCSS
- **Database**: PostgreSQL with 3NF normalized schema

## 📋 Prerequisites

- Java 17 or higher
- Node.js 18 or higher
- PostgreSQL 12 or higher
- Maven 3.6 or higher

## 🚀 Quick Start

### 1. Database Setup

First, ensure your PostgreSQL database is running and contains the seminar management schema with these tables:

- Users_3NF
- Seminars_3NF
- Speakers_3NF
- Registrations_3NF
- Payments_3NF
- Certificates_3NF
- Accommodations_3NF
- TravelArrangements_3NF
- Feedback_3NF
- Notifications_3NF
- Reports_3NF
- Attendance_3NF
- System_Logs_3NF
- Seminar_Speakers_3NF

### 2. Backend Setup

```bash
cd backend

# Update database connection in src/main/resources/application.properties
# spring.datasource.url=jdbc:postgresql://localhost:5432/your_database
# spring.datasource.username=your_username
# spring.datasource.password=your_password

# Build and run
mvn clean install
mvn spring-boot:run
```

The backend will start on `http://localhost:8080`

### 3. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

The frontend will start on `http://localhost:3000`

## 🔧 Configuration

### Backend Configuration

Edit `backend/src/main/resources/application.properties`:

```properties
# Database Configuration
spring.datasource.url=jdbc:postgresql://localhost:5432/seminar_management
spring.datasource.username=postgres
spring.datasource.password=password

# Server Configuration
server.port=8080

# CORS Configuration
spring.web.cors.allowed-origins=http://localhost:3000
```

### Frontend Configuration

The frontend automatically proxies API requests to the backend. No additional configuration needed for development.

## 📚 API Documentation

Once the backend is running, visit:

- Swagger UI: `http://localhost:8080/api/swagger-ui.html`
- OpenAPI JSON: `http://localhost:8080/api/api-docs`

## 🎯 Features

### Database Schema Management

- **Table Viewer**: Browse all tables, view schema and data
- **Column Metadata**: Data types, constraints, relationships
- **Foreign Key Relationships**: Visual representation of table relationships

### Data Operations (DML)

- **CRUD Operations**: Create, Read, Update, Delete records
- **Pagination**: Handle large datasets efficiently
- **Data Validation**: Form validation based on schema constraints

### Schema Operations (DDL)

- **Create Tables**: Interactive table creation
- **Alter Tables**: Modify existing table structure
- **Drop Tables**: Remove tables with confirmation
- **Index Management**: Create and drop indexes

### SQL Console

- **Raw Query Execution**: Execute any SQL query
- **Query History**: Keep track of executed queries
- **Result Visualization**: Tabular display of query results
- **Error Handling**: Detailed error messages and execution time

## 🛡️ Security Features

- **Parameterized Queries**: Protection against SQL injection
- **CORS Configuration**: Secure cross-origin requests
- **Input Validation**: Server-side validation for all inputs
- **Error Handling**: Graceful error handling without exposing sensitive information

## 🔌 REST API Endpoints

### Schema Management

- `GET /api/schema/tables` - List all tables
- `GET /api/schema/{table}/columns` - Get table columns

### Data Manipulation (DML)

- `GET /api/dml/{table}` - Get table data (paginated)
- `POST /api/dml/{table}/insert` - Insert new record
- `PUT /api/dml/{table}/update/{id}` - Update record
- `DELETE /api/dml/{table}/delete/{id}` - Delete record

### Schema Definition (DDL)

- `POST /api/ddl/create-table` - Create new table
- `POST /api/ddl/alter-table` - Alter table structure
- `POST /api/ddl/drop-table` - Drop table
- `POST /api/ddl/create-index` - Create index
- `POST /api/ddl/drop-index` - Drop index

### Query Execution

- `POST /api/query/execute` - Execute raw SQL query

## 🧪 Testing

### Backend Testing

```bash
cd backend
mvn test
```

### Frontend Testing

```bash
cd frontend
npm test
```

## 📦 Production Build

### Backend

```bash
cd backend
mvn clean package
java -jar target/seminar-management-backend-1.0.0.jar
```

### Frontend

```bash
cd frontend
npm run build
npm start
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Troubleshooting

### Common Issues

1. **Database Connection Failed**

   - Verify PostgreSQL is running
   - Check connection parameters in application.properties
   - Ensure database exists and user has proper permissions

2. **CORS Errors**

   - Verify frontend is running on http://localhost:3000
   - Check CORS configuration in backend

3. **Port Already in Use**
   - Backend: Change `server.port` in application.properties
   - Frontend: Use `npm run dev -- -p 3001` to use different port

## 📞 Support

For issues and questions, please create an issue in the repository.
