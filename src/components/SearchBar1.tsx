import { useState } from "react";
import Box from "@mui/material/Box";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import InputBase from "@mui/material/InputBase";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";

interface SearchBar1Props {
  careType: string;
  onCareTypeChange: (type: string) => void;
  location: string;
  onLocationChange: (location: string) => void;
  onSearch: () => void;
}

const CARE_TYPE_OPTIONS = [
  "All subjects",
  "Child Care",
  "Senior Care",
  "Adult Care",
  "Housekeeping",
  "Pet Care",
  "Tutoring",
];

function VerticalDivider() {
  return (
    <Box
      sx={{
        width: "1px",
        alignSelf: "stretch",
        my: "12px",
        bgcolor: "#d5d0c8",
        flexShrink: 0,
      }}
    />
  );
}

const CareTypeIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6b6560" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);

const LocationIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#6b6560" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const CalendarIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#6b6560" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
  </svg>
);

const ClockIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#6b6560" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);

export default function SearchBar1({
  careType,
  onCareTypeChange,
  location,
  onLocationChange,
  onSearch,
}: SearchBar1Props) {
  const [whenValue] = useState("");
  const [timeValue] = useState("");

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        bgcolor: "#fff",
        borderRadius: "9999px",
        border: "1px solid #d5d0c8",
        boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
        height: 64,
        overflow: "hidden",
      }}
    >
      {/* Care type */}
      <Box sx={{ display: "flex", alignItems: "center", gap: "10px", pl: "20px", pr: "16px", flexShrink: 0, minWidth: 180 }}>
        <Box sx={{ display: "flex", alignItems: "center", flexShrink: 0, color: "#6b6560" }}>
          <CareTypeIcon />
        </Box>
        <Box>
          <Typography sx={{ fontSize: "0.6875rem", fontWeight: 500, color: "#8c8579", lineHeight: 1.2, letterSpacing: "0.02em" }}>
            Care type
          </Typography>
          <Select
            value={careType}
            onChange={(e) => onCareTypeChange(e.target.value)}
            variant="standard"
            disableUnderline
            sx={{
              fontFamily: '"DM Sans", sans-serif',
              fontSize: "0.9375rem",
              fontWeight: 600,
              color: "#273040",
              lineHeight: 1.3,
              "& .MuiSelect-select": {
                py: 0,
                pr: "20px !important",
                minHeight: "auto",
              },
              "& .MuiSelect-icon": {
                color: "#8c8579",
                right: 0,
              },
            }}
            MenuProps={{
              slotProps: {
                paper: {
                  sx: {
                    borderRadius: "12px",
                    mt: 1,
                    boxShadow: "0 8px 30px rgba(0,0,0,0.12)",
                  },
                },
              },
            }}
          >
            {CARE_TYPE_OPTIONS.map((option) => (
              <MenuItem
                key={option}
                value={option}
                sx={{ fontFamily: '"DM Sans", sans-serif', fontSize: "0.875rem" }}
              >
                {option}
              </MenuItem>
            ))}
          </Select>
        </Box>
      </Box>

      <VerticalDivider />

      {/* Where */}
      <Box sx={{ display: "flex", alignItems: "center", gap: "10px", px: "16px", flex: 1, minWidth: 0 }}>
        <Box sx={{ display: "flex", alignItems: "center", flexShrink: 0, color: "#6b6560" }}>
          <LocationIcon />
        </Box>
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Typography sx={{ fontSize: "0.6875rem", fontWeight: 500, color: "#8c8579", lineHeight: 1.2, letterSpacing: "0.02em" }}>
            Where
          </Typography>
          <InputBase
            value={location}
            onChange={(e) => onLocationChange(e.target.value)}
            placeholder="City, state, or zip"
            sx={{
              fontFamily: '"DM Sans", sans-serif',
              fontSize: "0.9375rem",
              fontWeight: 600,
              color: "#273040",
              width: "100%",
              "& input": { p: 0, height: "auto", lineHeight: 1.3 },
              "& input::placeholder": { color: "#8c8579", fontWeight: 400, opacity: 1 },
            }}
          />
        </Box>
      </Box>

      <VerticalDivider />

      {/* When */}
      <Box sx={{ display: "flex", alignItems: "center", gap: "10px", px: "16px", flex: 1, minWidth: 0 }}>
        <Box sx={{ display: "flex", alignItems: "center", flexShrink: 0, color: "#6b6560" }}>
          <CalendarIcon />
        </Box>
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Typography sx={{ fontSize: "0.6875rem", fontWeight: 500, color: "#8c8579", lineHeight: 1.2, letterSpacing: "0.02em" }}>
            When
          </Typography>
          <InputBase
            value={whenValue}
            placeholder="Add Dates"
            sx={{
              fontFamily: '"DM Sans", sans-serif',
              fontSize: "0.9375rem",
              fontWeight: 400,
              color: "#273040",
              width: "100%",
              "& input": { p: 0, height: "auto", lineHeight: 1.3 },
              "& input::placeholder": { color: "#8c8579", opacity: 1 },
            }}
          />
        </Box>
      </Box>

      <VerticalDivider />

      {/* Time */}
      <Box sx={{ display: "flex", alignItems: "center", gap: "10px", px: "16px", flex: 1, minWidth: 0 }}>
        <Box sx={{ display: "flex", alignItems: "center", flexShrink: 0, color: "#6b6560" }}>
          <ClockIcon />
        </Box>
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Typography sx={{ fontSize: "0.6875rem", fontWeight: 500, color: "#8c8579", lineHeight: 1.2, letterSpacing: "0.02em" }}>
            Time
          </Typography>
          <InputBase
            value={timeValue}
            placeholder="Add times"
            sx={{
              fontFamily: '"DM Sans", sans-serif',
              fontSize: "0.9375rem",
              fontWeight: 400,
              color: "#273040",
              width: "100%",
              "& input": { p: 0, height: "auto", lineHeight: 1.3 },
              "& input::placeholder": { color: "#8c8579", opacity: 1 },
            }}
          />
        </Box>
      </Box>

      {/* Search button */}
      <Box sx={{ pr: "8px", flexShrink: 0 }}>
        <IconButton
          onClick={onSearch}
          sx={{
            width: 48,
            height: 48,
            bgcolor: "#273040",
            color: "#fff",
            "&:hover": { bgcolor: "#1a2230" },
          }}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
        </IconButton>
      </Box>
    </Box>
  );
}
