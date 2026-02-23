// import React from "react";

interface Props {
  children: string;
  color?: "primary" | "secondary" | "danger";
  size?: string; //"btn-md" | "btn-xl";
  onClick: () => void;
}

const Button = ({ children, color = "primary", size, onClick }: Props) => {
  return (
    <button
      type="button"
      className={`btn btn-${color} ${size ?? ""} rounded-btn`}
      onClick={onClick}
    >
      {children}
    </button>
  );
};

export default Button;
