import React, { useState } from "react";
import { Search } from "lucide-react";

const SearchBar = ({ onSearch }) => {
  const [input, setInput] = useState("");

  const handleSearch = () => {
    if (input.trim()) {
      onSearch(input.trim());
      setInput("");
    }
  };

  return (
    <div className="flex items-center bg-white/30 rounded-xl overflow-hidden shadow">
      <input
        type="text"
        placeholder="Enter city..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && handleSearch()}
        className="flex-1 px-4 py-2 bg-transparent text-gray-900 placeholder-gray-700 outline-none"
      />
      <button
        onClick={handleSearch}
        className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white"
      >
        <Search size={20} />
      </button>
    </div>
  );
};

export default SearchBar;
