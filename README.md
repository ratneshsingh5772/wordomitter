# Word Omitter

A simple React application that dynamically filters out specific words from user input in real-time.

## Description

The Word Omitter application allows users to input text and see it processed by omitting predefined words. It features a toggle to switch between omitting words and showing all words, along with a clear function to reset the input and output.

## Features

- **Real-time Filtering**: As you type, the output updates instantly with specified words omitted.
- **Customizable Omitted Words**: Pass an array of words to omit via the `omitWords` prop.
- **Toggle Mode**: Switch between "Omit Words" and "Show All Words" modes.
- **Clear Functionality**: Reset both input and output areas with a single click.
- **Responsive Design**: Built with Tailwind CSS for a clean, modern UI.

## Requirements

1. The `WordOmitter` component accepts an `omitWords` prop: an array of strings representing words to filter out.
2. Display a text input field for user input.
3. Show processed output below the input, omitting specified words in real-time.
4. Include a toggle button to switch between omit and show-all modes.
5. Include a clear button to reset input and output.
6. Empty input results in empty output.

## Sample Interaction

### Initial State

- Input field: empty
- Output area: empty
- Button: "Show All Words" (Omit Mode enabled)

### User Action 1

- Type: "This is a test sentence."
- Output: "This is test sentence." (assuming "a" is omitted)

### User Action 2

- Click toggle button
- Output: "This is a test sentence." (showing all words)

### User Action 3

- Click clear button
- Both input and output are cleared

## Installation

1. Clone the repository:

   ```bash
   git clone <repository-url>
   cd wordomitter
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open [http://localhost:5173](http://localhost:5173) in your browser.

## Usage

- Type text in the input area.
- Watch the output update in real-time with words filtered.
- Use the toggle button to switch between filtered and unfiltered views.
- Click "Clear" to reset everything.

## Technologies Used

- **React 19**: For building the user interface
- **Vite**: For fast development and building
- **Tailwind CSS**: For styling
- **ESLint**: For code linting

## Project Structure

```text
src/
├── components/
│   ├── Header.jsx
│   ├── Navigation.jsx
│   ├── Footer.jsx
│   └── WordOmitter.jsx
├── App.jsx
├── main.jsx
└── index.css
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting
5. Submit a pull request

## License

This project is licensed under the MIT License.
