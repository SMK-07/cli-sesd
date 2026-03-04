# cli-sesd

A fully functional CLI tool built with Node.js and TypeScript using Object-Oriented Programming principles.

## Features
- **greet** – Greet a user by name (default: Suraj)
- **fileinfo** – Display file size, type, and created/modified dates
- **weather** – Get current weather for a specific city (requires OpenWeatherMap API key)
- **github** – Fetch basic information about a GitHub user
- **quote** – Get a random inspirational quote
- **joke** – Get a random programming joke
- **calc** – Evaluate a math expression
- **readfile** – Read and display the contents of a file
- **writefile** – Write content to a file
- **ip** – Fetch your current public IP and location info
- **version** – Display the current CLI version
- **help** – Show all available commands

## Prerequisites
- Node.js (v18 or higher recommended)
- npm

## Setup

1. Clone the repository:
```bash
   git clone https://github.com/SMK-07/cli-sesd.git
   cd cli-sesd
```

2. Install dependencies:
```bash
   npm install
```

3. Configure environment variables:
   Create a `.env` file in the root directory and add your API keys:
```env
   WEATHER_API_KEY=your_openweathermap_api_key_here
```

## Usage

You can run the CLI using npm scripts:

### Greet
```bash
npm run dev greet Suraj
```

### File Info
```bash
npm run dev fileinfo cli-sesd
```

### Weather Info
```bash
npm run dev weather [city_name]
```

### GitHub Info
```bash
npm run dev github [username]
```

### Random Quote
```bash
npm run dev quote
```

### Random Joke
```bash
npm run dev joke
```

### Calculator
```bash
npm run dev calc "3 * (4+2)"
```

### Read File
```bash
npm run dev readfile [filename]
```

### Write File
```bash
npm run dev writefile [filename] [content]
```

### IP Info
```bash
npm run dev ip
```

### Version
```bash
npm run dev version
```

## Development

Build the project:
```bash
npm run build
```

Start the compiled version:
```bash
npm start
```

## Tech Stack
- TypeScript
- Node.js
- Axios (HTTP requests)
- Commander (CLI framework)
- Dotenv (Environment variable management)
- Chalk (Terminal styling)

## License
This project is licensed under the ISC License.
