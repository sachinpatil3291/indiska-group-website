import { useState } from "react";
import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import Popover from "@mui/material/Popover";
import TextField from "@mui/material/TextField";
import Radio from "@mui/material/Radio";
import RadioGroup from "@mui/material/RadioGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import Typography from "@mui/material/Typography";

interface Filters {
  payRateMin?: number;
  payRateMax?: number;
  employmentType?: string;
  backgroundChecked?: boolean;
}

interface FilterChipsProps {
  filters: Filters;
  onFilterChange: (filters: Filters) => void;
  onSearch?: (query: string) => void;
}

type PopoverType = "search" | "payRate" | "employmentType" | null;

const EMPLOYMENT_OPTIONS = ["Full-time", "Part-time", "Flexible"] as const;

const chipBase = {
  borderRadius: "9999px",
  fontFamily: '"DM Sans", sans-serif',
  fontSize: "0.875rem",
  fontWeight: 500,
  borderColor: "#e8e4dc",
  color: "#1E1E1E",
  cursor: "pointer",
  "&:hover": {
    borderColor: "#1b6a50",
    bgcolor: "rgba(27, 106, 80, 0.06)",
  },
} as const;

const chipActive = {
  ...chipBase,
  bgcolor: "#1b6a50",
  color: "#fff",
  borderColor: "#1b6a50",
  "&:hover": {
    bgcolor: "#165842",
    borderColor: "#165842",
  },
} as const;

const FilterIcon = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
  </svg>
);

const SearchIcon = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);

export default function FilterChips({
  filters,
  onFilterChange,
  onSearch,
}: FilterChipsProps) {
  const [activePopover, setActivePopover] = useState<PopoverType>(null);
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const hasPayRate =
    filters.payRateMin !== undefined || filters.payRateMax !== undefined;
  const hasEmploymentType = !!filters.employmentType;
  const hasAnyFilter =
    hasPayRate || hasEmploymentType || !!filters.backgroundChecked;

  const handlePopoverOpen = (
    event: React.MouseEvent<HTMLElement>,
    type: PopoverType
  ) => {
    setAnchorEl(event.currentTarget);
    setActivePopover(type);
  };

  const handlePopoverClose = () => {
    setAnchorEl(null);
    setActivePopover(null);
  };

  const handleSearchSubmit = () => {
    if (onSearch && searchQuery.trim()) {
      onSearch(searchQuery.trim());
    }
    handlePopoverClose();
  };

  const handlePayRateChange = (
    field: "payRateMin" | "payRateMax",
    value: string
  ) => {
    const numValue = value === "" ? undefined : Number(value);
    onFilterChange({ ...filters, [field]: numValue });
  };

  const handleEmploymentTypeChange = (value: string) => {
    onFilterChange({
      ...filters,
      employmentType: filters.employmentType === value ? undefined : value,
    });
    handlePopoverClose();
  };

  const handleBackgroundCheckedToggle = () => {
    onFilterChange({
      ...filters,
      backgroundChecked: !filters.backgroundChecked,
    });
  };

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        gap: "8px",
        overflowX: "auto",
        py: "8px",
        scrollbarWidth: "none",
        "&::-webkit-scrollbar": { display: "none" },
      }}
    >
      {/* Filters chip */}
      <Chip
        icon={
          <Box
            component="span"
            sx={{
              display: "flex",
              alignItems: "center",
              color: hasAnyFilter ? "#fff" : "#1E1E1E",
            }}
          >
            <FilterIcon />
          </Box>
        }
        label="Filters"
        variant={hasAnyFilter ? "filled" : "outlined"}
        sx={hasAnyFilter ? chipActive : chipBase}
      />

      {/* Smart search chip */}
      <Chip
        icon={
          <Box
            component="span"
            sx={{ display: "flex", alignItems: "center", color: "inherit" }}
          >
            <SearchIcon />
          </Box>
        }
        label="Smart search"
        variant="outlined"
        sx={chipBase}
      />

      {/* Search by name chip */}
      <Chip
        label="Search by name"
        variant="outlined"
        sx={chipBase}
        onClick={(e) => handlePopoverOpen(e, "search")}
      />

      {/* Pay rate chip */}
      <Chip
        label={
          hasPayRate
            ? `$${filters.payRateMin ?? "0"} - $${filters.payRateMax ?? "..."}/hr`
            : "Pay rate"
        }
        variant={hasPayRate ? "filled" : "outlined"}
        sx={hasPayRate ? chipActive : chipBase}
        onClick={(e) => handlePopoverOpen(e, "payRate")}
        onDelete={
          hasPayRate
            ? () =>
                onFilterChange({
                  ...filters,
                  payRateMin: undefined,
                  payRateMax: undefined,
                })
            : undefined
        }
      />

      {/* Employment type chip */}
      <Chip
        label={
          hasEmploymentType ? filters.employmentType : "Employment type"
        }
        variant={hasEmploymentType ? "filled" : "outlined"}
        sx={hasEmploymentType ? chipActive : chipBase}
        onClick={(e) => handlePopoverOpen(e, "employmentType")}
        onDelete={
          hasEmploymentType
            ? () =>
                onFilterChange({ ...filters, employmentType: undefined })
            : undefined
        }
      />

      {/* Background checked chip */}
      <Chip
        label="Background checked"
        variant={filters.backgroundChecked ? "filled" : "outlined"}
        sx={filters.backgroundChecked ? chipActive : chipBase}
        onClick={handleBackgroundCheckedToggle}
      />

      {/* Search by name popover */}
      <Popover
        open={activePopover === "search"}
        anchorEl={anchorEl}
        onClose={handlePopoverClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
        transformOrigin={{ vertical: "top", horizontal: "left" }}
        slotProps={{
          paper: {
            sx: {
              mt: "8px",
              borderRadius: "12px",
              border: "1px solid #e8e4dc",
              boxShadow: "0 8px 24px rgba(0,0,0,0.08)",
              p: "16px",
              minWidth: 260,
            },
          },
        }}
      >
        <Typography
          sx={{
            fontFamily: '"DM Sans", sans-serif',
            fontSize: "0.875rem",
            fontWeight: 600,
            color: "#1E1E1E",
            mb: "8px",
          }}
        >
          Search by name
        </Typography>
        <TextField
          autoFocus
          size="small"
          placeholder="Enter a name..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleSearchSubmit();
          }}
          fullWidth
          sx={{
            "& .MuiOutlinedInput-root": {
              borderRadius: "8px",
              fontFamily: '"DM Sans", sans-serif',
              fontSize: "0.875rem",
              "& fieldset": { borderColor: "#e8e4dc" },
              "&:hover fieldset": { borderColor: "#1b6a50" },
              "&.Mui-focused fieldset": { borderColor: "#1b6a50" },
            },
          }}
        />
      </Popover>

      {/* Pay rate popover */}
      <Popover
        open={activePopover === "payRate"}
        anchorEl={anchorEl}
        onClose={handlePopoverClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
        transformOrigin={{ vertical: "top", horizontal: "left" }}
        slotProps={{
          paper: {
            sx: {
              mt: "8px",
              borderRadius: "12px",
              border: "1px solid #e8e4dc",
              boxShadow: "0 8px 24px rgba(0,0,0,0.08)",
              p: "16px",
              minWidth: 260,
            },
          },
        }}
      >
        <Typography
          sx={{
            fontFamily: '"DM Sans", sans-serif',
            fontSize: "0.875rem",
            fontWeight: 600,
            color: "#1E1E1E",
            mb: "12px",
          }}
        >
          Pay rate ($/hr)
        </Typography>
        <Box sx={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <TextField
            size="small"
            type="number"
            placeholder="Min"
            value={filters.payRateMin ?? ""}
            onChange={(e) =>
              handlePayRateChange("payRateMin", e.target.value)
            }
            sx={{
              width: 100,
              "& .MuiOutlinedInput-root": {
                borderRadius: "8px",
                fontFamily: '"DM Sans", sans-serif',
                fontSize: "0.875rem",
                "& fieldset": { borderColor: "#e8e4dc" },
                "&:hover fieldset": { borderColor: "#1b6a50" },
                "&.Mui-focused fieldset": { borderColor: "#1b6a50" },
              },
            }}
          />
          <Typography
            sx={{
              fontFamily: '"DM Sans", sans-serif',
              fontSize: "0.875rem",
              color: "#1E1E1E",
            }}
          >
            to
          </Typography>
          <TextField
            size="small"
            type="number"
            placeholder="Max"
            value={filters.payRateMax ?? ""}
            onChange={(e) =>
              handlePayRateChange("payRateMax", e.target.value)
            }
            sx={{
              width: 100,
              "& .MuiOutlinedInput-root": {
                borderRadius: "8px",
                fontFamily: '"DM Sans", sans-serif',
                fontSize: "0.875rem",
                "& fieldset": { borderColor: "#e8e4dc" },
                "&:hover fieldset": { borderColor: "#1b6a50" },
                "&.Mui-focused fieldset": { borderColor: "#1b6a50" },
              },
            }}
          />
        </Box>
      </Popover>

      {/* Employment type popover */}
      <Popover
        open={activePopover === "employmentType"}
        anchorEl={anchorEl}
        onClose={handlePopoverClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
        transformOrigin={{ vertical: "top", horizontal: "left" }}
        slotProps={{
          paper: {
            sx: {
              mt: "8px",
              borderRadius: "12px",
              border: "1px solid #e8e4dc",
              boxShadow: "0 8px 24px rgba(0,0,0,0.08)",
              p: "16px",
              minWidth: 200,
            },
          },
        }}
      >
        <Typography
          sx={{
            fontFamily: '"DM Sans", sans-serif',
            fontSize: "0.875rem",
            fontWeight: 600,
            color: "#1E1E1E",
            mb: "8px",
          }}
        >
          Employment type
        </Typography>
        <RadioGroup
          value={filters.employmentType ?? ""}
          onChange={(e) => handleEmploymentTypeChange(e.target.value)}
        >
          {EMPLOYMENT_OPTIONS.map((option) => (
            <FormControlLabel
              key={option}
              value={option}
              control={
                <Radio
                  size="small"
                  sx={{
                    color: "#e8e4dc",
                    "&.Mui-checked": { color: "#1b6a50" },
                  }}
                />
              }
              label={option}
              sx={{
                "& .MuiFormControlLabel-label": {
                  fontFamily: '"DM Sans", sans-serif',
                  fontSize: "0.875rem",
                  color: "#1E1E1E",
                },
              }}
            />
          ))}
        </RadioGroup>
      </Popover>
    </Box>
  );
}
