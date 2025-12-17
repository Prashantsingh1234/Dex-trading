import { MenuItem, Select, SelectChangeEvent } from "@mui/material";
import React from "react";
import "./styles.css";

interface SelectDaysProps {
  days: number;
  handleDaysChange: (event: SelectChangeEvent<number>) => void;
  noPTag?: boolean;
}

function SelectDays({ days, handleDaysChange, noPTag }: SelectDaysProps) {
  return (
    <div className="select-days" style={{ marginBottom: noPTag ? "0" : undefined }}>
      {!noPTag && <p>Price change in </p>}
      <Select
        value={days}
        onChange={(e) => handleDaysChange(e)}
        sx={{
          height: "2.5rem",
          color: "var(--white)",
          "& .MuiOutlinedInput-notchedOutline": {
            borderColor: "var(--white)",
          },
          "& .MuiSvgIcon-root": {
            color: "var(--white)",
          },
          "&:hover": {
            "&& fieldset": {
              borderColor: "#3a80e9",
            },
          },
        }}
      >
        <MenuItem value={7}>7 Days</MenuItem>
        <MenuItem value={30}>30 Days</MenuItem>
        <MenuItem value={60}>60 Days</MenuItem>
        <MenuItem value={90}>90 Days</MenuItem>
        <MenuItem value={120}>120 Days</MenuItem>
        <MenuItem value={365}>1 Year</MenuItem>
      </Select>
    </div>
  );
}

export default SelectDays;
