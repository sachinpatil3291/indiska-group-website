import { useState, useMemo, useCallback } from "react";
import { useSearchParams } from "react-router-dom";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import Button from "@mui/material/Button";
import { professionals, careCategories } from "../data/professionals";
import type { Professional } from "../data/professionals";
import SearchBar1 from "../components/SearchBar1";
import FilterChips from "../components/FilterChips";
import ProfessionalCard from "../components/ProfessionalCard";
import ProfessionalPreview from "../components/ProfessionalPreview";

function parseRate(rate: string): [number, number] {
  const nums = rate.match(/\d+/g);
  if (!nums) return [0, 999];
  return [Number(nums[0]), nums[1] ? Number(nums[1]) : Number(nums[0])];
}

export default function BrowsePage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const initialCategory = searchParams.get("category") || "All";
  const initialQuery = searchParams.get("q") || "";

  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [careType, setCareType] = useState(
    initialCategory !== "All" ? initialCategory : "All subjects",
  );
  const [location, setLocation] = useState("");
  const [sortBy, setSortBy] = useState("recommended");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  const [filters, setFilters] = useState<{
    payRateMin?: number;
    payRateMax?: number;
    employmentType?: string;
    backgroundChecked?: boolean;
  }>({});

  const allCategories = ["All", ...careCategories];

  const handleCategoryChange = useCallback(
    (_: React.SyntheticEvent, value: number) => {
      const cat = allCategories[value];
      setActiveCategory(cat);
      setCareType(cat === "All" ? "All subjects" : cat);
      setSearchParams((prev) => {
        if (cat === "All") prev.delete("category");
        else prev.set("category", cat);
        return prev;
      });
    },
    [allCategories, setSearchParams],
  );

  const handleSearch = useCallback(() => {
    const cat = careType === "All subjects" ? "All" : careType;
    setActiveCategory(cat);
    setSearchParams((prev) => {
      if (cat === "All") prev.delete("category");
      else prev.set("category", cat);
      if (searchQuery) prev.set("q", searchQuery);
      else prev.delete("q");
      return prev;
    });
  }, [careType, searchQuery, setSearchParams]);

  const handleNameSearch = useCallback(
    (query: string) => {
      setSearchQuery(query);
      setSearchParams((prev) => {
        if (query) prev.set("q", query);
        else prev.delete("q");
        return prev;
      });
    },
    [setSearchParams],
  );

  const handleFavorite = useCallback((id: string) => {
    setFavorites((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const filtered = useMemo(() => {
    let result: Professional[] = [...professionals];

    if (activeCategory !== "All") {
      result = result.filter((p) => p.categories.includes(activeCategory));
    }

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.bio.toLowerCase().includes(q) ||
          p.specialties.some((s) => s.toLowerCase().includes(q)),
      );
    }

    if (location) {
      const loc = location.toLowerCase();
      result = result.filter(
        (p) =>
          p.city.toLowerCase().includes(loc) ||
          p.location.toLowerCase().includes(loc),
      );
    }

    if (filters.payRateMin !== undefined || filters.payRateMax !== undefined) {
      result = result.filter((p) => {
        const [min, max] = parseRate(p.rate);
        if (filters.payRateMin !== undefined && max < filters.payRateMin)
          return false;
        if (filters.payRateMax !== undefined && min > filters.payRateMax)
          return false;
        return true;
      });
    }

    if (filters.employmentType) {
      const type = filters.employmentType.toLowerCase();
      result = result.filter((p) => p.employmentType === type);
    }

    if (filters.backgroundChecked) {
      result = result.filter((p) =>
        p.badges.some((b) => b.toLowerCase().includes("background")),
      );
    }

    if (sortBy === "rating") {
      result.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === "reviews") {
      result.sort((a, b) => b.reviewCount - a.reviewCount);
    }

    return result;
  }, [activeCategory, searchQuery, location, filters, sortBy]);

  const selectedProfessional = selectedId
    ? filtered.find((p) => p.id === selectedId) || filtered[0] || null
    : filtered[0] || null;

  return (
    <Box sx={{ maxWidth: 1280, mx: "auto", px: "40px", py: "24px" }}>
      <SearchBar1
        careType={careType}
        onCareTypeChange={setCareType}
        location={location}
        onLocationChange={setLocation}
        onSearch={handleSearch}
      />

      <Tabs
        value={allCategories.indexOf(activeCategory)}
        onChange={handleCategoryChange}
        variant="scrollable"
        scrollButtons="auto"
        sx={{
          mt: "20px",
          mb: "4px",
          "& .MuiTab-root": {
            textTransform: "none",
            fontFamily: '"DM Sans", sans-serif',
            fontSize: "0.875rem",
            fontWeight: 600,
            color: "#767676",
            minWidth: "auto",
            px: "16px",
            "&.Mui-selected": { color: "#1b6a50" },
          },
          "& .MuiTabs-indicator": { bgcolor: "#1b6a50" },
        }}
      >
        {allCategories.map((cat) => (
          <Tab key={cat} label={cat} />
        ))}
      </Tabs>

      <FilterChips
        filters={filters}
        onFilterChange={setFilters}
        onSearch={handleNameSearch}
      />

      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          mt: "12px",
          mb: "16px",
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <Typography
            sx={{ fontSize: "0.875rem", fontWeight: 700, color: "#1E1E1E" }}
          >
            {filtered.length} professional{filtered.length !== 1 ? "s" : ""}{" "}
            found
          </Typography>
          <Button
            variant="text"
            size="small"
            sx={{
              textTransform: "none",
              color: "#1b6a50",
              fontWeight: 600,
              fontSize: "0.8125rem",
              "&:hover": { bgcolor: "rgba(27, 106, 80, 0.04)" },
            }}
          >
            Save search
          </Button>
        </Box>

        <Box sx={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <Typography sx={{ fontSize: "0.8125rem", color: "#767676" }}>
            Sort by:
          </Typography>
          <Select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            variant="standard"
            disableUnderline
            sx={{
              fontFamily: '"DM Sans", sans-serif',
              fontSize: "0.8125rem",
              fontWeight: 600,
              color: "#1E1E1E",
              "& .MuiSelect-select": { py: 0 },
            }}
          >
            <MenuItem value="recommended" sx={{ fontSize: "0.8125rem" }}>
              Recommended
            </MenuItem>
            <MenuItem value="rating" sx={{ fontSize: "0.8125rem" }}>
              Highest rated
            </MenuItem>
            <MenuItem value="reviews" sx={{ fontSize: "0.8125rem" }}>
              Most reviews
            </MenuItem>
          </Select>
        </Box>
      </Box>

      <Box sx={{ display: "flex", gap: "24px" }}>
        <Box
          sx={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            gap: "12px",
          }}
        >
          {filtered.length === 0 ? (
            <Box
              sx={{
                textAlign: "center",
                py: "48px",
                bgcolor: "#f7f8f5",
                borderRadius: "16px",
              }}
            >
              <Typography
                sx={{
                  fontSize: "1.125rem",
                  fontWeight: 600,
                  color: "#1E1E1E",
                  mb: "8px",
                }}
              >
                No professionals found
              </Typography>
              <Typography sx={{ fontSize: "0.875rem", color: "#767676" }}>
                Try adjusting your filters or search criteria
              </Typography>
            </Box>
          ) : (
            filtered.map((pro) => (
              <ProfessionalCard
                key={pro.id}
                professional={pro}
                isSelected={
                  (selectedId ? selectedId : filtered[0]?.id) === pro.id
                }
                onClick={() => setSelectedId(pro.id)}
                onFavorite={handleFavorite}
              />
            ))
          )}
        </Box>

        <Box
          sx={{
            width: 380,
            flexShrink: 0,
            display: { xs: "none", md: "block" },
          }}
        >
          {selectedProfessional && (
            <ProfessionalPreview professional={selectedProfessional} />
          )}
        </Box>
      </Box>
    </Box>
  );
}
