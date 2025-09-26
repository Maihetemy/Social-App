# Social App

A simple social networking REST API built with Express and Sequelize (MySQL). It supports users, posts, and comments with full CRUD operations and relational queries.

## Features

- **User Management**
  - Signup new users with validation
  - Update, retrieve, and soft-delete users
  - Exclude sensitive fields from responses

- **Posts**
  - Create posts (only by registered users)
  - Delete posts (only by post owners)
  - Retrieve posts with user and comment details
  - Get comment count per post

- **Comments**
  - Bulk create comments
  - Update comments (only by comment owners)
  - Find or create comments by post, user, and content
  - Search comments by word
  - Get recent comments for a post
  - Get comment details with user and post info

## Project Structure

- [`index.js`](index.js): Entry point, initializes Express and bootstraps the app.
- [`src/bootstrap.js`](src/bootstrap.js): Sets up routers and database connection.
- [`src/DB/connection.js`](src/DB/connection.js): Sequelize DB connection and sync.
- [`src/DB/associations.js`](src/DB/associations.js): Defines model relationships.
- [`src/DB/models/`](src/DB/models/): Sequelize models for User, Post, and Comment.
- [`src/modules/`](src/modules/): Feature modules for users, posts, and comments.
  - Each module has controller and service files.

## API Endpoints

See [`Social App.postman_collection.json`](Social%20App.postman_collection.json) for example requests.

### Users

- `POST /users/signup` — Register a new user
- `GET /users/` — Get all users
- `GET /users/:id` — Get user by ID (excludes role)
- `PUT /users/:id` — Update user by ID
- `DELETE /users/:id` — Soft delete user

### Posts

- `POST /posts/` — Create a post
- `DELETE /posts/:id` — Delete post (owner only)
- `GET /posts/details` — Get posts with user and comment info
- `GET /posts/comment-count` — Get posts with comment counts

### Comments

- `POST /comments/` — Bulk create comments
- `PATCH /comments/:id` — Update comment (owner only)
- `POST /comments/find-or-create` — Find or create comment
- `GET /comments/search?word=...` — Search comments by word
- `GET /comments/newest/:postId` — Get 3 newest comments for a post
- `GET /comments/details/:id` — Get comment with user and post info

## Setup

1. Install dependencies:
    ```sh
    npm install
    ```
2. Configure MySQL (see [`src/DB/connection.js`](src/DB/connection.js) for credentials).
3. Start the server:
    ```sh
    npm run start:dev
    ```
4. Test endpoints using Postman or the provided collection.

## Notes

- Uses Sequelize’s paranoid mode for soft deletes.
- Validation and authorization checks are implemented in service files.
- Modular structure for scalability.

## License

ISC
