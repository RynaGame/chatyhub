# CrimsonDonate Setup and Deployment Instructions

## Setup
1. Clone the repository:
   ```bash
   git clone https://github.com/RynaGame/chatyhub.git
   cd chatyhub
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure environment variables by creating a `.env` file in the root directory. Below is a sample configuration:
   ```env
   DATABASE_URL=your_database_url
   PORT=3000
   SECRET_KEY=your_secret_key
   ```

## Deployment for Local Testing
1. Start the application:
   ```bash
   npm start
   ```
2. Open your browser and navigate to `http://localhost:3000` to see the application in action.

## Additional Notes
- Ensure you have Node.js and npm installed before proceeding with the setup.