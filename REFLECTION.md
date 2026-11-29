# Module 14 – Lab 2 Secure Record Storage

Secure Record Storage using Node.js, Express, MongoDB, and JWT Authentication

## 1. Project Overview

This project extends the previous Module 14 – Lab 1 Basic Login System to implement secure record storage with user-specific ownership and access control.

Instead of creating a new application from scratch, I reused the existing `basic_login_system` project from Lab 1 and built upon its existing user registration, login, password hashing, and JWT authentication functionality.

The existing authentication functionality was retained, and new features were added to allow authenticated users to create, retrieve, update, and delete their own notes.

Each note is associated with the user who created it. The application verifies ownership before allowing users to update or delete notes, ensuring that one user cannot access or modify another user's records.

The project demonstrates the implementation of JWT authentication middleware, protected API routes, MongoDB relationships using Mongoose ObjectId references, and ownership-based authorization.

## 2. Technologies Used

The following technologies, packages, and tools were used to develop this project:

- **Node.js** – JavaScript runtime environment used to execute the application.
- **Express.js** – Web framework used to create the server and API routes.
- **MongoDB** – NoSQL database used to store user information and notes.
- **Mongoose** – ODM library used to define schemas, create models, and interact with MongoDB.
- **bcrypt** – Used in the existing Lab 1 authentication system to hash passwords and verify user credentials.
- **jsonwebtoken** – Used to generate and verify JSON Web Tokens.
- **dotenv** – Used to load environment variables from the `.env` file.
- **Postman** – Used to test API endpoints, authentication, authorization, and HTTP responses.
- **Visual Studio Code** – Used as the development environment.
- **Git and GitHub** – Used for version control, maintaining project history, and storing the project repository.

## 3. Project Features

The application includes the following features:

- **Existing User Registration:** Reuses the Lab 1 functionality to register users with a username, email, and password.
- **Existing User Login:** Allows registered users to log in using their email and password.
- **Password Hashing:** Retains the existing bcrypt password hashing functionality from Lab 1.
- **JWT Generation:** Generates a signed JSON Web Token after successful login.
- **JWT Authentication Middleware:** Verifies the JWT token included in the Authorization header.
- **Protected Notes API Routes:** Ensures that only authenticated users can access the Notes API.
- **User Ownership Reference:** Adds a `user` field to the Note model using `Schema.Types.ObjectId` and references the User model.
- **Create Notes:** Allows authenticated users to create notes associated with their own user ID.
- **Retrieve User-Specific Notes:** Retrieves only the notes belonging to the authenticated user.
- **Update Own Notes:** Allows users to update their own notes after verifying ownership.
- **Delete Own Notes:** Allows users to delete their own notes after verifying ownership.
- **Ownership Validation:** Prevents users from updating or deleting notes belonging to other users.
- **Error Handling:** Returns appropriate HTTP status codes and error messages for unsuccessful or unauthorized requests.

## 4. Project Folder Structure

The Lab 2 project was created by extending the existing Lab 1 `basic_login_system` application.

The outer `secure-record-storage` folder acts as the Git repository root, while the inner `basic_login_system` folder contains the Node.js application.

```text
secure-record-storage/
│
├── .gitignore
├── REFLECTION.md
│
└── basic_login_system/
    │
    ├── config/
    │   └── db.js
    │
    ├── middleware/
    │   └── authMiddleware.js
    │
    ├── models/
    │   ├── User.js
    │   └── Note.js
    │
    ├── routes/
    │   ├── userRoutes.js
    │   └── noteRoutes.js
    │
    ├── screenshots/
    │   ├─ ... screenshots of Lab 2 testing
    │
    ├── lab1-screenshots/
    │   └── ... previous Lab 1 screenshots
    │
    ├── .env
    ├── .gitignore
    ├── index.js
    ├── package.json
    └── package-lock.json
```

### Description of Important Files

- **index.js:** Initializes the Express application, configures JSON middleware, connects the user and notes routes, establishes the database connection, and starts the server.
- **config/db.js:** Establishes a connection between the application and MongoDB using Mongoose.
- **models/User.js:** Contains the existing User schema, password hashing functionality, and password verification method from Lab 1.
- **models/Note.js:** Defines the Note schema, including the `user` field that references the User model using Mongoose ObjectId.
- **routes/userRoutes.js:** Contains the existing user registration and login API endpoints from Lab 1.
- **routes/noteRoutes.js:** Implements the protected Notes API endpoints for creating, retrieving, updating, and deleting notes.
- **middleware/authMiddleware.js:** Verifies JWT tokens, extracts the decoded user information, attaches it to `req.user`, and allows authenticated requests to continue.
- **.env:** Stores configuration values such as the MongoDB connection string, JWT secret, and server port. This file is excluded from Git.
- **.gitignore:** Prevents sensitive files and unnecessary folders, such as `.env` and `node_modules`, from being committed to GitHub.
- **package.json:** Contains project dependencies and application configuration.
- **package-lock.json:** Records the exact dependency versions used by the project.
- **screenshots/:** Contains screenshots documenting Lab 2 implementation and Postman testing.
- **lab1-screenshots/:** Contains the screenshots from the previous Lab 1 project, organized separately from the Lab 2 screenshots.

## 5. API Endpoints

The application provides user authentication endpoints inherited from Lab 1 and additional protected Notes API endpoints implemented in Lab 2.

### 5.1 User Registration

**Endpoint:** `POST /api/users/register`

**Description:** Registers a new user by accepting a username, email, and password.

This functionality was reused from the existing Lab 1 project.

**Request Body:**

```json
{
  "username": "Student A",
  "email": "studentA@example.com",
  "password": "<password>"
}
```

**Successful Response:**

- **Status Code:** `201 Created`

```json
{
  "message": "User registered successfully!",
  "user": {
    "_id": "generated_user_id",
    "username": "Student A",
    "email": "studentA@example.com"
  }
}
```

The password is not included in the response.

### 5.2 User Login

**Endpoint:** `POST /api/users/login`

**Description:** Authenticates an existing user using their registered email and password. After successful authentication, the application generates a signed JWT.

This functionality was also reused from Lab 1.

**Request Body:**

```json
{
  "email": "studentA@example.com",
  "password": "<password>"
}
```

**Successful Response:**

- **Status Code:** `200 OK`

```json
{
  "message": "Login successful!",
  "token": "<generated_jwt_token>",
  "user": {
    "_id": "generated_user_id",
    "username": "Student A",
    "email": "studentA@example.com"
  }
}
```

The generated JWT is used to authenticate subsequent requests to the protected Notes API.

### 5.3 Create a Note

**Endpoint:** `POST /api/notes`

**Description:** Creates a new note for the authenticated user.

The user's ID is obtained from `req.user._id`, which is populated by the authentication middleware after successful JWT verification.

**Request Body:**

```json
{
  "title": "Student A Note",
  "content": "This is a note created by Student A."
}
```

**Authorization:** Bearer Token

**Successful Response:**

- **Status Code:** `201 Created`

The response contains the newly created note, including its generated ID and associated user ID.

### 5.4 Retrieve Notes

**Endpoint:** `GET /api/notes`

**Description:** Retrieves only the notes belonging to the authenticated user.

The application uses the authenticated user's ID to filter the notes stored in MongoDB.

**Authorization:** Bearer Token

**Successful Response:**

- **Status Code:** `200 OK`

Returns an array containing only the authenticated user's notes.

### 5.5 Update a Note

**Endpoint:** `PUT /api/notes/:id`

**Description:** Updates an existing note after verifying that the authenticated user owns the requested note.

The application first searches for the note using its ID. If the note exists, it compares the note's owner ID with the authenticated user's ID.

If the IDs do not match, the application returns a `403 Forbidden` response.

**Request Body:**

```json
{
  "title": "Updated Note Title",
  "content": "Updated note content."
}
```

**Authorization:** Bearer Token

**Successful Response:**

- **Status Code:** `200 OK`

Returns the updated note.

**Unauthorized Response:**

- **Status Code:** `403 Forbidden`

```json
{
  "message": "User is not authorized to update this note."
}
```

### 5.6 Delete a Note

**Endpoint:** `DELETE /api/notes/:id`

**Description:** Deletes an existing note only after verifying that the authenticated user owns it.

If the authenticated user attempts to delete another user's note, the application returns a `403 Forbidden` response.

**Authorization:** Bearer Token

**Successful Response:**

- **Status Code:** `200 OK`

```json
{
  "message": "Note deleted successfully."
}
```

**Unauthorized Response:**

- **Status Code:** `403 Forbidden`

```json
{
  "message": "User is not authorized to delete this note."
}
```

### 5.7 API Endpoint Summary

| HTTP Method | Endpoint | Purpose | Authentication Required |
|---|---|---|---|
| POST | `/api/users/register` | Register a new user | No |
| POST | `/api/users/login` | Authenticate an existing user | No |
| POST | `/api/notes` | Create a new note | Yes |
| GET | `/api/notes` | Retrieve the authenticated user's notes | Yes |
| PUT | `/api/notes/:id` | Update an owned note | Yes |
| DELETE | `/api/notes/:id` | Delete an owned note | Yes |

All Notes API endpoints are protected by the JWT authentication middleware.

## 6. API Testing and Screenshots

The API endpoints were tested using Postman with two separate registered users: Student A and Student B.

Both users were registered and logged in independently. Each user received a separate JWT token, which was used to test the protected Notes API endpoints.

The following test scenarios were performed to verify authentication, note ownership, and authorization.

### 6.1 Note Model with User Ownership

The Note model was updated to include a `user` field using `Schema.Types.ObjectId`, referencing the User model.

**Expected Result:** Each note should be associated with the user who created it.

**Actual Result:** The Note model includes the required user reference field.

![Note Model](basic_login_system/screenshots/01-note-model.png)

### 6.2 JWT Authentication Middleware

The authentication middleware was implemented to verify the JWT token provided in the Authorization header.

**Expected Result:** Requests with valid tokens should continue, while requests with missing, invalid, or expired tokens should be rejected.

**Actual Result:** The middleware successfully verifies JWT tokens, attaches the decoded user information to `req.user`, and returns `401 Unauthorized` for invalid or missing tokens.

![Authentication Middleware](basic_login_system/screenshots/02-auth-middleware.png)

### 6.3 Successful Registration of Student A

Student A was registered using the `POST /api/users/register` endpoint.

**Expected Result:** `201 Created`

**Actual Result:** Student A was successfully registered.

![Register Student A](basic_login_system/screenshots/03-register-student-a.png)

### 6.4 Successful Registration of Student B

Student B was registered using the same registration endpoint with a different email address.

**Expected Result:** `201 Created`

**Actual Result:** Student B was successfully registered.

![Register Student B](basic_login_system/screenshots/04-register-student-b.png)

### 6.5 Successful Login of Student A

Student A logged in using the registered email and password.

**Expected Result:** `200 OK` with a JWT token.

**Actual Result:** Student A successfully logged in and received a JWT token.

![Login Student A](basic_login_system/screenshots/05-login-student-a.png)

### 6.6 Successful Login of Student B

Student B logged in independently using their registered credentials.

**Expected Result:** `200 OK` with a separate JWT token.

**Actual Result:** Student B successfully logged in and received their own JWT token.

![Login Student B](basic_login_system/screenshots/06-login-student-b.png)

### 6.7 Create a Note as Student A

Student A created a note using the `POST /api/notes` endpoint with their JWT token.

**Expected Result:** `201 Created`

The note should be associated with Student A's user ID.

**Actual Result:** The note was successfully created and associated with Student A.

![Create Note Student A](basic_login_system/screenshots/07-create-note-student-a.png)

### 6.8 Create a Note as Student B

Student B created a separate note using their own JWT token.

**Expected Result:** `201 Created`

The note should be associated with Student B's user ID.

**Actual Result:** The note was successfully created and associated with Student B.

![Create Note Student B](basic_login_system/screenshots/08-create-note-student-b.png)

### 6.9 Retrieve Notes as Student A

Student A sent a `GET /api/notes` request using their JWT token.

**Expected Result:** `200 OK`

Only notes belonging to Student A should be returned.

**Actual Result:** Student A received only their own note. Student B's note was not included in the response.

![Retrieve Notes Student A](basic_login_system/screenshots/09-get-notes-student-a.png)

### 6.10 Retrieve Notes as Student B

Student B sent a `GET /api/notes` request using their own JWT token.

**Expected Result:** `200 OK`

Only notes belonging to Student B should be returned.

**Actual Result:** Student B received only their own note. Student A's note was not included in the response.

![Retrieve Notes Student B](basic_login_system/screenshots/10-get-notes-student-b.png)

### 6.11 Update Own Note as Student A

Student A updated their own note using the `PUT /api/notes/:id` endpoint.

**Expected Result:** `200 OK`

**Actual Result:** Student A successfully updated their own note.

![Update Note Student A](basic_login_system/screenshots/11-update-own-note-student-a.png)

### 6.12 Update Own Note as Student B

Student B updated their own note using their JWT token.

**Expected Result:** `200 OK`

**Actual Result:** Student B successfully updated their own note.

![Update Note Student B](basic_login_system/screenshots/12-update-own-note-student-b.png)

### 6.13 Attempt to Update Another User's Note

Student B attempted to update Student A's note using Student B's valid JWT token.

**Expected Result:** `403 Forbidden`

**Actual Result:** The application rejected the request and returned the message:

```json
{
  "message": "User is not authorized to update this note."
}
```

This confirmed that users cannot update notes belonging to other users.

![Unauthorized Update](basic_login_system/screenshots/13-unauthorized-update-student-b.png)

### 6.14 Attempt to Delete Another User's Note

Student B attempted to delete Student A's note using Student B's JWT token.

**Expected Result:** `403 Forbidden`

**Actual Result:** The application rejected the request and returned the message:

```json
{
  "message": "User is not authorized to delete this note."
}
```

This confirmed that users cannot delete notes belonging to other users.

![Unauthorized Delete](basic_login_system/screenshots/14-unauthorized-delete-student-b.png)

### 6.15 Delete Own Note as Student A

Student A deleted their own note using the `DELETE /api/notes/:id` endpoint.

**Expected Result:** `200 OK`

**Actual Result:** Student A successfully deleted their own note, and the application returned a successful deletion message.

![Delete Own Note](basic_login_system/screenshots/15-delete-own-note-student-a.png)

### 6.16 Access Notes API Without Authentication

The `GET /api/notes` endpoint was tested without providing a JWT token.

**Expected Result:** `401 Unauthorized`

**Actual Result:** The application rejected the request and returned an authentication error because no valid token was provided.

![Unauthenticated Request](basic_login_system/screenshots/16-unauthenticated-request.png)

### 6.17 API Testing Summary

| Test Scenario | Expected Result | Actual Result |
|---|---|---|
| Register Student A and Student B | Both accounts created successfully | Both students registered successfully. |
| Login as Student A and Student B | Each receives a separate JWT token | Both students received their respective tokens. |
| Create a note as Student A | Note associated with Student A | Note created successfully with Student A's user ID. |
| Create a note as Student B | Note associated with Student B | Note created successfully with Student B's user ID. |
| Retrieve notes as Student A | Only Student A's notes returned | Only Student A's note was returned. |
| Retrieve notes as Student B | Only Student B's notes returned | Only Student B's note was returned. |
| Update own note | Update successful | Both students successfully updated their own notes. |
| Student B updates Student A's note | 403 Forbidden | Request rejected with 403 Forbidden. |
| Student B deletes Student A's note | 403 Forbidden | Request rejected with 403 Forbidden. |
| Student A deletes own note | 200 OK | Note successfully deleted. |
| Access Notes API without a token | 401 Unauthorized | Request rejected with 401 Unauthorized. |

All the above test scenarios produced the expected results.

## 7. HTTP Status Codes and Their Meanings

The following HTTP status codes were used or handled by the application during API requests.

| Status Code | Meaning | Usage in This Project |
|---|---|---|
| 200 OK | Request successful | Retrieving, updating, and deleting notes successfully. |
| 201 Created | Resource created successfully | Registering a user and creating a note. |
| 400 Bad Request | Request could not be processed | Handling errors during note creation and updates. |
| 401 Unauthorized | Authentication is missing or invalid | Accessing protected Notes API routes without a valid JWT token. |
| 403 Forbidden | Authenticated user does not have permission | Attempting to update or delete another user's note. |
| 404 Not Found | Requested resource does not exist | Attempting to update or delete a note that cannot be found. |
| 500 Internal Server Error | Unexpected server error | Handling unexpected errors during note retrieval or deletion. |

This testing helped me understand the difference between authentication and authorization.

A user may be successfully authenticated but still be denied permission to access or modify another user's records.

## 8. Challenges Faced and How I Addressed Them

During the development and testing of this project, I encountered a few challenges that helped me better understand Express middleware, JWT authentication, Mongoose relationships, and ownership-based authorization.

### 8.1 Reusing the Existing Lab 1 Project

**Challenge:**

I needed to extend the existing Basic Login System without rebuilding the user registration and login functionality.

**How I Addressed It:**

I reused the existing `basic_login_system` project from Lab 1 and retained its user model, registration route, login route, password hashing, and JWT generation functionality.

I then added the Note model, authentication middleware, and protected Notes API routes.

This helped me understand how to extend an existing application while maintaining its existing functionality.

### 8.2 Understanding JWT Authentication Middleware

**Challenge:**

I needed to understand how the JWT token received during login could be used to protect the Notes API routes and identify the authenticated user.

**How I Addressed It:**

I created `authMiddleware.js` to extract the token from the Authorization header and verify it using `jwt.verify()`.

After successful verification, the decoded user information was assigned to `req.user`.

The middleware then calls `next()` to allow the request to continue to the next middleware or route handler.

This helped me understand how Express middleware works and how authenticated user information is made available to protected routes.

### 8.3 Associating Notes with Users

**Challenge:**

I needed to ensure that every note created in the application was associated with the user who created it.

**How I Addressed It:**

I updated the Note model by adding a `user` field using `Schema.Types.ObjectId` and referencing the User model.

When a user creates a note, the authenticated user's ID is assigned using `req.user._id`.

This helped me understand how Mongoose ObjectId references can be used to establish relationships between documents in MongoDB.

### 8.4 Implementing Ownership Checks

**Challenge:**

Authentication alone was not sufficient to prevent users from modifying another user's notes. I needed to verify ownership before allowing updates and deletions.

**How I Addressed It:**

Before updating or deleting a note, I retrieved the note using its ID and compared the note's owner ID with the authenticated user's ID.

If the IDs did not match, the application returned `403 Forbidden`.

I tested this functionality using Student A and Student B in Postman.

This helped me understand the importance of authorization and user-specific access control.

### 8.5 Handling Expired JWT Tokens During Testing

**Challenge:**

During Postman testing, I encountered `401 Unauthorized` responses when attempting to access protected routes because some JWT tokens had expired.

**How I Addressed It:**

I logged in again using the respective student's registered credentials and obtained a fresh JWT token.

I then used the new token in the Authorization tab of Postman to continue testing.

This helped me understand that JWT tokens have an expiration period and that users need to authenticate again after their tokens expire. Re-registering was not necessary.

### 8.6 Registering the Notes API Routes

**Challenge:**

After creating the Notes API router, I needed to ensure that it was correctly exported, imported, and registered in the main Express application.

I also encountered a module export issue while setting up the Notes router.

**How I Addressed It:**

I corrected the router export and registered the Notes API routes in `index.js` using:

```javascript
app.use("/api/notes", noteRoutes);
```

After correcting the setup, the application started successfully and the Notes API endpoints were accessible.

This helped me understand how Express routers are exported, imported, and connected to the main application.

## 9. Future Improvements

Although the project successfully implements secure note creation, retrieval, updating, and deletion with user-specific ownership validation, several additional features could further improve its security and functionality.

The following enhancements could be considered for future development:

1. **Input Validation:** Add additional validation for note titles and content to ensure that invalid or incomplete data is rejected.
2. **Rate Limiting:** Limit the number of login attempts within a specific time period to help prevent brute-force attacks.
3. **Refresh Tokens:** Introduce a secure refresh token mechanism to manage user sessions without requiring frequent logins.
4. **Pagination:** Implement pagination when retrieving notes to improve performance when users have a large number of records.
5. **Search and Filtering:** Allow users to search and filter their own notes based on titles or content.
6. **Automated Testing:** Add automated unit and integration tests to verify authentication, authorization, and ownership checks.

These improvements would help extend the current application into a more comprehensive and secure record management system.
