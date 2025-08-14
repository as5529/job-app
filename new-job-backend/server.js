// Filename: server.js
// This file sets up a basic Node.js backend with Express.js and
// a connection placeholder for a PostgreSQL database.

// The dotenv library loads environment variables from your .env file.
require('dotenv').config();

// Import required libraries
const express = require('express');
const { Pool } = require('pg'); // PostgreSQL client
const cors = require('cors'); // To allow cross-origin requests from the React frontend

// Initialize the Express application
const app = express();
const PORT = process.env.PORT || 3001; // Use port 3001 for the backend

// Middleware
app.use(cors()); // Enable CORS for all routes
app.use(express.json()); // Enable JSON body parsing

// -----------------------------------------------------------------------------
// PostgreSQL Database Connection Setup
// -----------------------------------------------------------------------------
// IMPORTANT: This uses environment variables for security.
// Create a .env file in the same directory as this file with the following:
// DB_USER=your_username
// DB_HOST=your_host (e.g., localhost)
// DB_NAME=your_database_name
// DB_PASSWORD=your_password
// DB_PORT=5432

// We're using a try-catch block to handle any connection errors gracefully.
let db;
try {
  // Log the environment variables to the console for debugging
  console.log('--- Database Connection Details from .env ---');
  console.log('DB_USER:', process.env.DB_USER || 'Not set');
  console.log('DB_HOST:', process.env.DB_HOST || 'Not set');
  console.log('DB_NAME:', process.env.DB_NAME || 'Not set');
  console.log('DB_PORT:', process.env.DB_PORT || 'Not set');
  // We only log a part of the password to prevent exposing it
  console.log('DB_PASSWORD:', process.env.DB_PASSWORD ? 'Password provided' : 'No password provided');
  console.log('-------------------------------------------');

  const pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT,
  });

  // Test the database connection
  pool.connect((err, client, done) => {
    if (err) {
      console.error('❌ Database connection failed. Please check your .env file and that your PostgreSQL server is running.');
      console.error('Error details:', err.stack);
      return;
    }
    console.log('✅ Successfully connected to the PostgreSQL database!');
    client.release(); // Release the client back to the pool
  });
  db = pool;
} catch (error) {
  console.error('❌ Failed to create database pool. Check your pg package installation and environment variables.');
  console.error('Error details:', error);
}

// -----------------------------------------------------------------------------
// API Routes
// -----------------------------------------------------------------------------

// GET endpoint to retrieve all job postings from the database
app.get('/api/jobs', async (req, res) => {
  console.log('Fetching all jobs...');
  try {
    // Check if the database connection is available
    if (!db) {
        throw new Error('Database connection is not available.');
    }
    // Query the database to get all jobs from the 'jobs' table
    const result = await db.query('SELECT * FROM jobs');
    // If the query is successful, send the results back as JSON
    console.log(`✅ Successfully fetched ${result.rows.length} jobs from the database.`);
    res.status(200).json(result.rows);
  } catch (err) {
    // If there's an error, log it and send a 500 status code
    console.error('❌ Error executing query:', err.message);
    res.status(500).json({ error: 'Internal Server Error', message: err.message });
  }
});

// POST endpoint to add a new job posting to the database
app.post('/api/jobs', async (req, res) => {
    const { title, company, location, type, experience, salary, description, requirements, responsibilities } = req.body;
    
    // Simple validation
    if (!title || !company) {
        return res.status(400).json({ error: 'Job title and company are required.' });
    }
    
    const queryText = `
        INSERT INTO jobs (title, company, location, type, experience, salary, description, requirements, responsibilities)
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
        RETURNING *;`;
        
    const values = [title, company, location, type, experience, salary, description, requirements, responsibilities];
    
    try {
        if (!db) {
            throw new Error('Database connection is not available.');
        }
        const result = await db.query(queryText, values);
        console.log(`✅ Job "${title}" published successfully.`);
        res.status(201).json(result.rows[0]);
    } catch (err) {
        console.error('❌ Error adding new job:', err.message);
        res.status(500).json({ error: 'Internal Server Error', message: err.message });
    }
});


// A simple root endpoint to confirm the server is running
app.get('/', (req, res) => {
  res.status(200).send('Job Board Backend is running!');
});

// -----------------------------------------------------------------------------
// Start the server
// -----------------------------------------------------------------------------
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
