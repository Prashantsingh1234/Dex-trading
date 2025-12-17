import React from "react";
import "./styles.css";
import Pagination from "@mui/material/Pagination";

interface PaginationControlledProps {
  page: number;
  handlePageChange: (event: React.ChangeEvent<unknown>, value: number) => void;
}

export default function PaginationControlled({ page, handlePageChange }: PaginationControlledProps) {
  return (
    <div className="pagination-div">
      <Pagination
        sx={{
          "& .MuiPaginationItem-root": {
            color: "var(--white) !important",
            border: "1px solid rgba(255, 182, 193, 0.4) !important",
            borderRadius: "0.5rem !important",
            // Baby red glassmorphism effect on buttons
            backgroundColor: "rgba(255, 182, 193, 0.15) !important",
            backdropFilter: "blur(10px) saturate(180%) !important",
            WebkitBackdropFilter: "blur(10px) saturate(180%) !important",
            transition: "all 0.3s ease !important",
            "&:hover": {
              backgroundColor: "rgba(255, 182, 193, 0.25) !important",
              backdropFilter: "blur(15px) saturate(200%) !important",
              WebkitBackdropFilter: "blur(15px) saturate(200%) !important",
              transform: "translateY(-2px) !important",
              boxShadow: "0 4px 16px rgba(255, 182, 193, 0.3) !important",
            },
            "&:active": {
              backgroundColor: "rgba(255, 182, 193, 0.35) !important",
              backdropFilter: "blur(20px) saturate(200%) !important",
              WebkitBackdropFilter: "blur(20px) saturate(200%) !important",
              transform: "translateY(0px) scale(0.95) !important",
              boxShadow: "0 2px 8px rgba(255, 182, 193, 0.4) !important",
            },
          },
          "& .Mui-selected": {
            backgroundColor: "rgba(58, 128, 233, 0.3) !important",
            backdropFilter: "blur(15px) saturate(200%) !important",
            WebkitBackdropFilter: "blur(15px) saturate(200%) !important",
            borderColor: "var(--blue) !important",
            color: "#fff !important",
            boxShadow: "0 4px 16px rgba(58, 128, 233, 0.4) !important",
            "&:hover": {
              backgroundColor: "rgba(109, 162, 240, 0.4) !important",
              backdropFilter: "blur(20px) saturate(200%) !important",
              WebkitBackdropFilter: "blur(20px) saturate(200%) !important",
            },
            "&:active": {
              backgroundColor: "rgba(58, 128, 233, 0.5) !important",
              backdropFilter: "blur(25px) saturate(200%) !important",
              WebkitBackdropFilter: "blur(25px) saturate(200%) !important",
              transform: "scale(0.95) !important",
            },
          },
          "& .MuiPaginationItem-ellipsis": {
            border: "none !important",
            color: "var(--white) !important",
            backgroundColor: "transparent !important",
            backdropFilter: "none !important",
            WebkitBackdropFilter: "none !important",
          },
        }}
        count={10}
        page={page}
        onChange={handlePageChange}
      />
    </div>
  );
}
