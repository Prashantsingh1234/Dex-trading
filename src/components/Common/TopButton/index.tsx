import React, { useEffect } from "react";
import ExpandLessRoundedIcon from "@mui/icons-material/ExpandLessRounded";

function TopButton() {
  useEffect(() => {
    // Get the button
    let mybutton = document.getElementById("top-btn");

    if (!mybutton) return;

    // When the user scrolls down 20px from the top of the document, show the button
    const scrollFunction = () => {
      if (
        document.body.scrollTop > 500 ||
        document.documentElement.scrollTop > 500
      ) {
        if (mybutton) mybutton.style.display = "flex";
      } else {
        if (mybutton) mybutton.style.display = "none";
      }
    };

    window.onscroll = function () {
      scrollFunction();
    };

    // Cleanup
    return () => {
      window.onscroll = null;
    };
  }, []);

  return (
    <div
      className="top-btn"
      id="top-btn"
      onClick={() => {
        document.body.scrollTop = 0;
        document.documentElement.scrollTop = 0;
      }}
    >
      <ExpandLessRoundedIcon />
    </div>
  );
}

export default TopButton;
