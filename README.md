<<<<<<< HEAD
# MERN Stack Management Systems

A full-stack MERN application with CRUD operations for four management systems:
1. Student Management System
2. Library Management System
3. Employee Management System
4. Flight Booking Management System

## Project Structure

```
FSDL/
├── server.js                 # Express backend server
├── package.json             # Backend dependencies
├── .env                     # Environment variables
└── student-portfolio/       # React frontend
    ├── src/
    │   ├── components/
    │   │   ├── StudentManagement.js
    │   │   ├── BookManagement.js
    │   │   ├── EmployeeManagement.js
    │   │   ├── FlightManagement.js
    │   │   └── Management.css
    │   ├── App.js
    │   └── App.css
    └── package.json
```

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

## Installation

### Backend Setup

1. Navigate to the project root:
```bash
cd c:\Users\lenovo\college\FSDL
```

2. Install backend dependencies:
```bash
npm install
```

3. Ensure MongoDB is running (local or update .env with MongoDB Atlas URI)

4. Start the backend server:
```bash
npm start
# or for development with auto-reload
npm run dev
```

The server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the React app:
```bash
cd student-portfolio
```

2. Install frontend dependencies:
```bash
npm install
```

3. Start the React development server:
```bash
npm start
```

The app will open at `http://localhost:3000`

## API Endpoints

### Student Management
- `POST /api/students` - Create student
- `GET /api/students` - Get all students
- `PUT /api/students/:rollNo` - Update student by Roll No
- `DELETE /api/students/:rollNo` - Delete student by Roll No

### Library Management
- `POST /api/books` - Create book
- `GET /api/books` - Get all books
- `PUT /api/books/:isbn` - Update book by ISBN
- `DELETE /api/books/:isbn` - Delete book by ISBN

### Employee Management
- `POST /api/employees` - Create employee
- `GET /api/employees` - Get all employees
- `PUT /api/employees/:employeeId` - Update employee by ID
- `DELETE /api/employees/:employeeId` - Delete employee by ID

### Flight Booking
- `POST /api/flights` - Create flight booking
- `GET /api/flights` - Get all bookings
- `PUT /api/flights/:phoneNumber` - Update booking by Phone Number
- `DELETE /api/flights/:phoneNumber` - Delete booking by Phone Number

## Features

### Student Management System
- **Fields**: First Name, Last Name, Roll No/ID, Password, Contact Number
- **Operations**: Create, Read, Update (by Roll No), Delete (by Roll No)

### Library Management System
- **Fields**: Book Name, ISBN No, Book Title, Author Name, Publisher Name
- **Operations**: Create, Read, Update (by ISBN), Delete (by ISBN)

### Employee Management System
- **Fields**: Employee Name, Employee ID, Department Name, Phone Number, Joining Date
- **Operations**: Create, Read, Update (by Employee ID), Delete (by Employee ID)

### Flight Booking Management System
- **Fields**: Passenger Name, From, To, Date, Departure Time, Arrival Time, Phone Number, Email ID
- **Operations**: Create, Read, Update (by Phone Number), Delete (by Phone Number)

## Usage

1. Open the application at `http://localhost:3000`
2. Click on any management system button
3. Fill in the form to add new records
4. Use the search functionality to find and update records
5. Click Edit to modify existing records
6. Click Delete to remove records
7. View all records in the table format

## Database Schema

All collections use MongoDB with the following structure:

**Students**: firstName, lastName, rollNo (unique), password, contactNumber
**Books**: bookName, isbn (unique), bookTitle, authorName, publisherName
**Employees**: employeeName, employeeId (unique), departmentName, phoneNumber, joiningDate
**Flights**: passengerName, from, to, date, departureDate, arrivalDate, phoneNumber (unique), emailId

## Technologies Used

- **Frontend**: React, CSS3
- **Backend**: Node.js, Express.js
- **Database**: MongoDB
- **Other**: Mongoose ODM, CORS

## Notes

- Ensure MongoDB is running before starting the backend
- The frontend expects the backend to run on `http://localhost:5000`
- All unique fields (rollNo, isbn, employeeId, phoneNumber) must be unique in the database
- Dates are stored in ISO format in MongoDB
=======
THIS IS FSDL LABORATORY ASSIGNEMENTS FOR COLLEGE PURPOSES
>>>>>>> 5aa2d79607c956778f2b06517de4e409db24cdbf
