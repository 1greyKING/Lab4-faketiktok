import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTv, faSearch } from "@fortawesome/free-solid-svg-icons";
import "../TopNavbar.css";

const TopNavbar = ({ onSearch }) => {
  const [open, setOpen] = useState(false);
  const [keyword, setKeyword] = useState("");

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && onSearch) {
      onSearch(keyword);
    }
  };

  return (
    <div className="top-navbar">
      <div className="top-left">
        <FontAwesomeIcon icon={faTv} />
      </div>
      <div className="top-center">
        <p>
          Following <span>| For You</span>
        </p>
      </div>
      <div className="top-right">
        {open && (
          <input
            type="text"
            placeholder="#hashtag"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            onKeyDown={handleKeyDown}
          />
        )}
        <FontAwesomeIcon
          icon={faSearch}
          className="search-icon"
          onClick={() => setOpen((prev) => !prev)}
        />
      </div>
    </div>
  );
};

export default TopNavbar;
