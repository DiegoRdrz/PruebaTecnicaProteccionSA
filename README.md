# API de Solicitudes (Spring Boot 4 / Java 21)

Servicio REST que gestiona solicitudes con priorización dinámica y autenticación JWT. Incluye roles USER/ADMIN, documentación OpenAPI y base de datos en memoria H2 lista para desarrollo.

## Características
- Autenticación y autorización con JWT (roles USER/ADMIN) @src/main/java/com/prueba/api/config/SecurityConfig.java#1-116
- Registro y login de usuarios @src/main/java/com/prueba/api/controller/AuthController.java#17-44
- Creación y consulta de solicitudes con cálculo de prioridad por reglas @src/main/java/com/prueba/api/service/PrioridadRuleEngine.java#1-32
- Persistencia con JPA/Hibernate y H2 en memoria (PostgreSQL listo para producción)
- Documentación Swagger UI (`/swagger-ui.html`) y consola H2 (`/h2-console`)

## Tecnologías y dependencias principales
- Spring Boot 4.0.1 (Web MVC, Security, Data JPA, Validation) @pom.xml#33-95
- JWT (jjwt-api/impl/jackson) @pom.xml#113-127
- Base de datos: H2 en desarrollo, PostgreSQL en despliegue @pom.xml#62-70
- Lombok y ModelMapper @pom.xml#72-107
- Springdoc OpenAPI para Swagger UI @pom.xml#98-102

## Estructura rápida
- `controller`: Endpoints REST (`AuthController`, `SolicitudController`)
- `service`: Lógica de negocio y seguridad (`AuthService`, `SolicitudService`, `JwtService`, `PrioridadRuleEngine`, `UserService`)
- `entity`: Entidades y enums (`User`, `Solicitud`, `Role`, `TipoSolicitud`)
- `config`: Seguridad y filtro JWT (`SecurityConfig`, `JwtAuthenticationFilter`)
- `repository`: Repositorios JPA (`UserRepository`, `SolicitudRepository`)
- `exception`: Excepciones y manejador global `GlobalExceptionHandler` @src/main/java/com/prueba/api/exception/GlobalExceptionHandler.java#22-143

## Configuración por defecto (src/main/resources/application.properties)
- Puerto: `server.port=8081`
- H2 en memoria: `jdbc:h2:mem:pruebadb`, consola en `/h2-console`
- JPA: `spring.jpa.hibernate.ddl-auto=create-drop`
- JWT: `jwt.secret` (clave base64) y `jwt.expiration=86400000` (1 día)
- Swagger: `/api-docs` y `/swagger-ui.html`
- Usuario de Spring Security en propiedades (`admin/admin123`) solo útil si se habilita, pero la seguridad principal usa JWT y la tabla `users`.

Para producción (ej. Railway) use PostgreSQL con `DATABASE_URL` y ajuste `spring.jpa.hibernate.ddl-auto=update` (ver comentarios en properties).

## Requisitos
- Java 21
- Maven 3.9+

## Cómo ejecutar en local
1) Instalar dependencias y levantar la aplicación:
```bash
mvn spring-boot:run
```
2) La API quedará en `http://localhost:8081`.
3) Consolas útiles:
   - Swagger UI: `http://localhost:8081/swagger-ui.html`
   - API Docs (OpenAPI): `http://localhost:8081/api-docs`
   - H2 Console: `http://localhost:8081/h2-console` (JDBC URL: `jdbc:h2:mem:pruebadb`, user `sa`, sin password).

## Flujo de autenticación
1) Registrar usuario (crea ROLE_USER por defecto).  
2) Hacer login y obtener token JWT.  
3) Enviar `Authorization: Bearer <token>` en endpoints protegidos.  
4) Para probar roles ADMIN, asigne `role='ADMIN'` al usuario desde H2/PostgreSQL tras registrarlo.

## Endpoints

### Auth (públicos)
- **POST `/api/auth/register`** — Crear usuario.  
  Body:
  ```json
  {"username":"jdoe","email":"jdoe@mail.com","password":"secret123"}
  ```
  Respuesta 201:
  ```json
  {"token":"<jwt>","type":"Bearer","username":"jdoe","email":"jdoe@mail.com","role":"USER","message":"User registered successfully"}
  ```

- **POST `/api/auth/login`** — Obtener JWT.  
  Body:
  ```json
  {"username":"jdoe","password":"secret123"}
  ```
  Respuesta 200 igual a `AuthResponse`.

### Solicitudes (JWT requerido)
Reglas de autorización definidas en `SecurityConfig`:  
- POST `/api/solicitudes` → roles `USER` o `ADMIN`  
- GET `/api/solicitudes` → solo `ADMIN`  
- GET `/api/solicitudes/priorizadas` → solo `ADMIN`

Modelos:
```json
// SolicitudRequest
{"tipo":"INCIDENTE|REQUERIMIENTO|CONSULTA","prioridadManual":1,"usuario":"juan.perez"}

// SolicitudResponse
{
  "id": 1,
  "tipo": "INCIDENTE",
  "prioridadManual": 3,
  "fechaCreacion": "2024-05-30T12:34:56",
  "usuario": "juan.perez",
  "prioridadCalculada": 9
}
```

Endpoints:
- **POST `/api/solicitudes`** — Crea solicitud, 201 con `SolicitudResponse`.
- **GET `/api/solicitudes`** — Lista todas, 200 `[SolicitudResponse]`.
- **GET `/api/solicitudes/priorizadas`** — Lista priorizadas (regla: INCIDENTE +5; +1 por día de antigüedad), 200 `[SolicitudResponse]`.

## Ejemplos rápidos (curl)
```bash
# Registrar
curl -X POST http://localhost:8081/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"jdoe","email":"jdoe@mail.com","password":"secret123"}'

# Login
TOKEN=$(curl -s -X POST http://localhost:8081/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"jdoe","password":"secret123"}' | jq -r .token)

# Crear solicitud (USER o ADMIN)
curl -X POST http://localhost:8081/api/solicitudes \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"tipo":"INCIDENTE","prioridadManual":3,"usuario":"juan.perez"}'

# Listar priorizadas (ADMIN)
curl -H "Authorization: Bearer $TOKEN" http://localhost:8081/api/solicitudes/priorizadas
```

## Manejo de errores
El `GlobalExceptionHandler` unifica respuestas @src/main/java/com/prueba/api/exception/GlobalExceptionHandler.java#22-143:
- Validación (`@Valid`): 400 con `details` de campos.
- Credenciales inválidas: 401.
- Usuario ya existe: 409.
- Recurso no encontrado (sin solicitudes): 404.
- Errores no controlados: 500.

Estructura `ErrorResponse`:
```json
{
  "timestamp": "2024-05-30T12:00:00",
  "status": 400,
  "error": "Validation Error",
  "message": "Invalid input data",
  "path": "/api/solicitudes",
  "details": ["prioridadManual: must be greater than or equal to 1"]
}
```

## Notas de despliegue
- Ajuste variables de entorno para base de datos y JWT (`jwt.secret`, `jwt.expiration`).
- Cambie `spring.jpa.hibernate.ddl-auto` según la estrategia deseada (ej. `update` en producción).
- Mantenga la clave JWT segura y suficientemente larga (Base64).
