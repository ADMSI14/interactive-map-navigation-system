// import React from "react";
// import { useState } from "react";

interface Props {
  //children: string;
  // color?: "primary" | "secondary" | "danger";
  //type?: "rounded-btn" | "rounded-btn-xl";
  // onClick: () => void;
}

// const [query, setQuery] = useState<string>("");

// const handleSearch = () => {
//   console.log("Searching for: ", query);
// };

/*
value={query}
  onChange={(e) => setQuery(e.target.value)}
*/

// Keeping code above as a reference, it was default code upon creation

const SearchBar = ({}: Props) => {
  return (
    <div className="container mt-4">
      <div className="input-group">
        <input type="text" className="form-control" placeholder="Search..." />
        <button className="btn btn-primary">Search</button>
      </div>
    </div>
  );
};

export default SearchBar;
