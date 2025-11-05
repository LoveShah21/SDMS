# Seminar Management Backend

Spring Boot REST API for PostgreSQL database administration with pure JDBC implementation.

## 🚀 Quick Start

1. **Configure Database Connection**

   ```bash
   # Edit src/main/resources/application.properties
   spring.datasource.url=jdbc:postgresql://localhost:5432/your_database
   spring.datasource.username=your_username
   spring.datasource.password=your_password
   ```

2. **Build and Run**

   ```bash
   mvn clean install
   mvn spring-boot:run
   ```

3. **Access API Documentation**
   - Swagger UI: http://localhost:8080/api/swagger-ui.html
   - OpenAPI JSON: http://localhost:8080/api/api-docs

## 🏗️ Architecture

- **Framework**: Spring Boot 3.2
- **Java Version**: 17+
- **Database Access**: Pure JDBC with JdbcTemplate
- **Documentation**: OpenAPI 3 with Swagger UI
- **Build Tool**: Maven

## 📁 Project Structure

```
src/main/java/com/seminar/
├── SeminarManagementApplication.java    # Main application class
├── config/
│   ├── DatabaseConfig.java             # Database configuration
│   └── CorsConfig.java                  # CORS configuration
├── controller/
│   ├── SchemaController.java            # Schema introspection APIs
│   ├── DMLController.java               # Data manipulation APIs
│   ├── DDLController.java               # Schema definition APIs
│   └── QueryController.java             # Raw query execution
├── service/
│   └── DatabaseService.java             # Core database operations
├── model/
│   ├── TableMetadata.java               # Table metadata model
│   ├── ColumnMetadata.java              # Column metadata model
│   └── ForeignKeyMetadata.java          # Foreign key model
└── dto/
    ├── QueryRequest.java                # Query request DTO
    └── QueryResponse.java               # Query response DTO
```

## 🔌 API Endpoints

### Schema Management

- `GET /api/schema/tables` - List all tables with metadata
- `GET /api/schema/{tableName}/columns` - Get columns for specific table

### Data Manipulation (DML)

- `GET /api/dml/{tableName}?page=0&size=10&sortBy=id&sortDir=ASC` - Get paginated table data
- `POST /api/dml/{tableName}/insert` - Insert new record
- `PUT /api/dml/{tableName}/update/{id}` - Update existing record
- `DELETE /api/dml/{tableName}/delete/{id}` - Delete record

### Schema Definition (DDL)

- `POST /api/ddl/create-table` - Create new table
- `POST /api/ddl/alter-table` - Alter table structure
- `POST /api/ddl/drop-table` - Drop table
- `POST /api/ddl/create-index` - Create index
- `POST /api/ddl/drop-index` - Drop index

### Raw Query Execution

- `POST /api/query/execute` - Execute parameterized SQL query

## 🛡️ Security Features

- **SQL Injection Protection**: All queries use parameterized statements
- **CORS Configuration**: Configurable cross-origin resource sharing
- **Input Validation**: Server-side validation for all inputs
- **Error Handling**: Secure error messages without sensitive data exposure

## ⚙️ Configuration

### Database Configuration

```properties
# Database Connection
spring.datasource.url=jdbc:postgresql://localhost:5432/seminar_management
spring.datasource.username=postgres
spring.datasource.password=password
spring.datasource.driver-class-name=org.postgresql.Driver

# Server Configuration
server.port=8080
server.servlet.context-path=/api

# CORS Configuration
spring.web.cors.allowed-origins=http://localhost:3000
spring.web.cors.allowed-methods=GET,POST,PUT,DELETE,OPTIONS
spring.web.cors.allowed-headers=*
spring.web.cors.allow-credentials=true
```

### Logging Configuration

```properties
# Logging
logging.level.com.seminar=DEBUG
logging.level.org.springframework.jdbc=DEBUG
```

## 🧪 Testing

Run tests with Maven:

```bash
mvn test
```

## 📦 Building for Production

1. **Create JAR file**

   ```bash
   mvn clean package
   ```

2. **Run JAR file**

   ```bash
   java -jar target/seminar-management-backend-1.0.0.jar
   ```

3. **Environment Variables**
   ```bash
   export DB_URL=jdbc:postgresql://prod-server:5432/seminar_db
   export DB_USERNAME=prod_user
   export DB_PASSWORD=prod_password
   java -jar target/seminar-management-backend-1.0.0.jar
   ```

## 🔧 Development

### Adding New Endpoints

1. Create controller method with proper annotations
2. Add service layer logic if needed
3. Update OpenAPI documentation
4. Add tests

### Database Schema Changes

The application automatically introspects the database schema on startup. No manual schema configuration required.

## 📊 Monitoring

### Health Check

- Endpoint: `GET /api/actuator/health`
- Enable in application.properties: `management.endpoints.web.exposure.include=health`

### Metrics

- Endpoint: `GET /api/actuator/metrics`
- Enable in application.properties: `management.endpoints.web.exposure.include=metrics`
