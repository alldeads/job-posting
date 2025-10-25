# Job Board Backend

A Node.js + TypeScript backend for a job board with moderator notifications and external job API integration.

## Features

- Moderator notified on first job post by email
- Job posting and approval/spam marking
- Combines local jobs with external jobs from https://mrge-group-gmbh.jobs.personio.de/xml

## Endpoints

- `POST /jobs` — Post a new job (fields: title, description, email)
- `GET /jobs` — List all jobs (local + external)

## Setup

1. Install dependencies:
   ```sh
   npm install
   ```
2. Start server:
   ```sh
   npm start
   ```

## Notes

- Moderator notification is logged to console for demo.
- Jobs are stored in-memory for simplicity.
