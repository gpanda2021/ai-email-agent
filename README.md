# AI Email Lead Qualification Agent

This project demonstrates an AI-powered system that analyzes incoming emails and determines whether they represent potential sales leads.

## Features

- Email intent detection
- Lead scoring system
- Automated reply generation
- REST API for email analysis

## Example Request

POST /analyze-email

{
 "message": "Hi I want pricing details for your software"
}

## Example Response

{
 "intent": "sales",
 "lead_score": 8,
 "reply": "Thank you for contacting us. Our team will get back to you shortly."
}

## Tech Stack

Node.js  
Express.js  
AI processing logic