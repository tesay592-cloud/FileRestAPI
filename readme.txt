API Endpoints Documentation

GET    /users          - Get all users
POST   /users          - Create new user
GET    /users/id      - Get user by ID
PUT    /users/id      - Update user
DELETE /users/id      - Delete user

Request Body (POST/PUT):
{
  "name": "string",
  "email": "email@example.com"
}

Response Format:
{
  "success": true/false,
  "data": {},
  "message": "string"
}