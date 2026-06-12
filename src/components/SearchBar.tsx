import Box from "@mui/material/Box";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import InputBase from "@mui/material/InputBase";
import IconButton from "@mui/material/IconButton";

interface SearchBarProps {
  careType: string;
  onCareTypeChange: (type: string) => void;
  location: string;
  onLocationChange: (location: string) => void;
  onSearch: () => void;
}

const CARE_TYPE_OPTIONS = [
  "Child Care",
  "Senior Care",
  "Adult Care",
  "Housekeeping",
  "Pet Care",
  "Tutoring",
];

const inputSx = {
  fontFamily: '"DM Sans", sans-serif',
  fontSize: "0.875rem",
  px: 2,
  width: "100%",
} as const;

function VerticalDivider() {
  return (
    <Box
      sx={{
        width: "1px",
        alignSelf: "stretch",
        bgcolor: "#e8e4dc",
        flexShrink: 0,
      }}
    />
  );
}

export default function SearchBar({
  careType,
  onCareTypeChange,
  location,
  onLocationChange,
  onSearch,
}: SearchBarProps) {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        bgcolor: "#fff",
        borderRadius: "16px",
        border: "1px solid #e8e4dc",
        boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
        height: 56,
        overflow: "hidden",
      }}
    >
      {/* Care type */}
      <Box sx={{ px: 2, flexShrink: 0 }}>
        <Select
          value={careType}
          onChange={(e) => onCareTypeChange(e.target.value)}
          variant="standard"
          disableUnderline
          sx={{
            fontFamily: '"DM Sans", sans-serif',
            fontSize: "0.875rem",
            "& .MuiSelect-select": {
              py: 0,
              pr: "24px !important",
            },
          }}
          MenuProps={{
            slotProps: {
              paper: {
                sx: {
                  borderRadius: "12px",
                  mt: 1,
                  boxShadow: "0 4px 20px rgba(0,0,0,0.10)",
                },
              },
            },
          }}
        >
          {CARE_TYPE_OPTIONS.map((option) => (
            <MenuItem
              key={option}
              value={option}
              sx={{
                fontFamily: '"DM Sans", sans-serif',
                fontSize: "0.875rem",
              }}
            >
              {option}
            </MenuItem>
          ))}
        </Select>
      </Box>

      <VerticalDivider />

      {/* Where */}
      <Box sx={{ px: 2, flex: 1, minWidth: 0 }}>
        <InputBase
          value={location}
          onChange={(e) => onLocationChange(e.target.value)}
          placeholder="City, state, or zip"
          sx={inputSx}
        />
      </Box>

      <VerticalDivider />

      {/* When */}
      <Box sx={{ px: 2, flex: 1, minWidth: 0 }}>
        <InputBase placeholder="Date" sx={inputSx} />
      </Box>

      <VerticalDivider />

      {/* Time */}
      <Box sx={{ px: 2, flex: 1, minWidth: 0 }}>
        <InputBase placeholder="Time" sx={inputSx} />
      </Box>

      {/* Search button */}
      <Box sx={{ px: 1, flexShrink: 0 }}>
        <IconButton
          onClick={onSearch}
          sx={{
            width: 40,
            height: 40,
            bgcolor: "#1b6a50",
            color: "#fff",
            "&:hover": {
              bgcolor: "#165842",
            },
          }}
        >
          <svg
            width="18"
            height="18"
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
