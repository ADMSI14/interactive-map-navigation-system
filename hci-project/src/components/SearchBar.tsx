// import React from "react";
// import { useState } from "react";

// Keeping code above as a reference, it was default code upon creation

interface Props {
  placeholder?: string;
  searchButtonLabel?: string;
}

const SearchBar = ({ placeholder = "Search...", searchButtonLabel = "Search" }: Props) => {
  return (
    <div className="container mt-4">
      <div className="input-group">
        <input type="text" className="form-control" placeholder={placeholder} />
        <button className="btn btn-primary">{searchButtonLabel}</button>
      </div>
    </div>
  );
};

export default SearchBar;
