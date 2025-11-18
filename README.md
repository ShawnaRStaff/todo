# ToDo List

A simple todo list application built with vanilla HTML, CSS, and JavaScript. This project is from **JavaScript by Example - Chapter 1** exercise.

## Features

- Add new tasks
- Mark tasks as complete/incomplete
- Delete tasks
- Persistent storage using localStorage
- Responsive design with Bootstrap

## Technologies Used

- **HTML5** - Markup structure
- **CSS3** - Styling (with Bootstrap 3)
- **JavaScript (ES2015)** - Application logic
- **Babel** - Transpiles ES2015 to browser-compatible JavaScript
- **localStorage** - Client-side data persistence

## Project Structure

```
todo/
├── src/
│   └── scripts.js          # Source JavaScript (ES2015)
├── dist/
│   └── scripts.js          # Transpiled JavaScript (generated)
├── index.html              # Main HTML file
├── styles.css              # Custom styles
├── package.json            # Project dependencies and scripts
└── README.md               # This file
```

## Installation

1. Clone the repository:
```bash
git clone https://github.com/ShawnaRStaff/todo.git
cd todo
```

2. Install dependencies:
```bash
npm install
```

## Usage

### Development Mode

Run the development server with automatic transpilation:

```bash
npm run watch
```

This will:
- Start a local server at `http://localhost:8080`
- Watch for changes in `src/scripts.js`
- Automatically transpile ES2015 code to `dist/scripts.js`

Open your browser and navigate to `http://localhost:8080`

### Build for Production

To build the project (transpile without watching):

```bash
npm run build
```

## How It Works

1. **Adding Tasks**: Enter a task in the input field and click "Add" or press Enter
2. **Completing Tasks**: Click the checkbox next to a task to mark it as complete
3. **Deleting Tasks**: Click the trash icon to remove a task
4. **Persistence**: All tasks are automatically saved to localStorage and will persist across page refreshes

## Scripts

- `npm run watch` - Run development server and watch for changes
- `npm run build` - Build production-ready code
- `npm run serve` - Start http-server only
- `npm run babel` - Transpile code once

## License

ISC

## Author

Built as part of JavaScript by Example learning exercises
