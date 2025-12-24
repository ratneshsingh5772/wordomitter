import React, { useState } from "react";
import PropTypes from "prop-types";

const OMITTED_WORDS = ["a", "the", "and", "or", "but"];

// 1. Accept 'omitWords' as a prop, defaulting to the constant if not provided 
function WordOmitter({ omitWords = OMITTED_WORDS }) {
  const [inputText, setInputText] = useState("");
  
  // 2. Renamed state from 'omitWords' to 'omitMode' to avoid conflict with the prop
  const [omitMode, setOmitMode] = useState(true);

  const handleInputChange = (e) => {
    setInputText(e.target.value);
  };

  const toggleOmitWords = () => {
    setOmitMode(!omitMode);
  };

  const clearFields = () => {
    // 3. Clear the input state [cite: 153]
    setInputText("");
  };

  const getProcessedText = () => {
    // 4. If input is empty, output matches (handled naturally by empty string) [cite: 154]
    // If Omit Mode is off, return original text [cite: 152]
    if (!omitMode) {
      return inputText;
    }

    // 5. Filter logic: Split by space, remove words in the omit list, join back [cite: 151]
    return inputText
      .split(" ")
      .filter((word) => !omitWords.includes(word))
      .join(" ");
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-lg shadow-lg">
      <textarea
        placeholder="Type here..."
        value={inputText}
        onChange={handleInputChange}
        data-testid="input-area"
        className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
        rows="4"
      />
      <div className="flex gap-2 mt-4">
        <button
          onClick={toggleOmitWords}
          data-testid="action-btn"
          className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          {/* Button label logic based on omitMode state [cite: 159] */}
          {omitMode ? "Show All Words" : "Omit Words"}
        </button>
        <button
          onClick={clearFields}
          data-testid="clear-btn"
          className="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-500"
        >
          Clear
        </button>
      </div>
      <div className="mt-4">
        <h2 className="text-lg font-semibold mb-2">Output:</h2>
        <p
          data-testid="output-text"
          className="p-3 bg-gray-100 rounded-md min-h-[100px] whitespace-pre-wrap"
        >
          {getProcessedText()}
        </p>
      </div>
    </div>
  );
}

WordOmitter.propTypes = {
  omitWords: PropTypes.arrayOf(PropTypes.string),
};

export { WordOmitter };