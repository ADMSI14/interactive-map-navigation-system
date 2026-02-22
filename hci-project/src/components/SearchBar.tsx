import React from "react";

interface Props {
  //children: string;
  // color?: "primary" | "secondary" | "danger";
  type?: "rounded-btn" | "rounded-btn-xl";
  // onClick: () => void;
}

const SearchBar = ({ type = "rounded-btn" }: Props) => {
  return (
    <input
      type="text"
      className={"form-control " + type}
      placeholder="Search..."
    />
  );
};

export default SearchBar;
