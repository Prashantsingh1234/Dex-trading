import React from "react";
import "./styles.css";

interface ButtonProps {
  text: string;
  onClick?: () => void;
  outlined?: boolean;
}

function Button({ text, onClick, outlined }: ButtonProps) {
  return (
    <div
      className={outlined ? "btn-outlined" : "btn"}
      onClick={() => onClick && onClick()}
    >
      {text}
    </div>
  );
}

export default Button;
