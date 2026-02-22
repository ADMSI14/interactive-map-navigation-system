// import React from "react";

interface Props {
  children: string;
  color?: "primary" | "secondary" | "danger";
  type?: "rounded-btn" | "rounded-btn-xl";
  onClick: () => void;
}

const Button = ({
  children,
  color = "primary",
  type = "rounded-btn",
  onClick,
}: Props) => {
  return (
    <button
      type="button"
      className={"btn btn-" + color + " " + type}
      onClick={onClick}
    >
      {children}
    </button>
  );
};

export default Button;
