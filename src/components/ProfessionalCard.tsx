import { useState } from "react";
import { motion } from "framer-motion";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import type { Professional } from "../data/professionals";

interface ProfessionalCardProps {
  professional: Professional;
  isSelected: boolean;
  onClick: () => void;
  onFavorite?: (id: string) => void;
}

function ProfessionalCard({
  professional,
  isSelected,
  onClick,
  onFavorite,
}: ProfessionalCardProps) {
  const [isFavorited, setIsFavorited] = useState(false);

  const handleFavorite = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsFavorited((prev) => !prev);
    onFavorite?.(professional.id);
  };

  const fullStars = Math.floor(professional.rating);
  const hasHalfStar = professional.rating - fullStars >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

  return (
    <motion.div
      whileHover={{ y: -1 }}
      transition={{ duration: 0.18 }}
      onClick={onClick}
      style={{ cursor: "pointer" }}
    >
      <Box
        sx={{
          display: "flex",
          gap: "16px",
          p: "16px",
          bgcolor: isSelected ? "rgba(27,106,80,0.03)" : "#fff",
          border: "1px solid #e8e4dc",
          borderLeft: isSelected ? "3px solid #1b6a50" : "1px solid #e8e4dc",
          borderRadius: "14px",
          position: "relative",
          transition: "all 0.2s ease",
          "&:hover": {
            boxShadow: "0 4px 16px rgba(0,0,0,0.06)",
          },
        }}
      >
        {/* Left: Profile image */}
        <Box
          component="img"
          src={professional.image}
          alt={professional.name}
          sx={{
            width: 80,
            height: 80,
            borderRadius: "12px",
            objectFit: "cover",
            flexShrink: 0,
          }}
        />

        {/* Right: Content */}
        <Box sx={{ flex: 1, minWidth: 0 }}>
          {/* Top row: Name + Rate */}
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
            }}
          >
            <Typography
              sx={{
                fontWeight: 700,
                fontSize: "1rem",
                lineHeight: 1.3,
                color: "#1e1e1e",
              }}
            >
              {professional.name}
            </Typography>
            <Typography
              sx={{
                fontWeight: 700,
                fontSize: "1rem",
                color: "#1b6a50",
                whiteSpace: "nowrap",
                ml: "12px",
              }}
            >
              {professional.rate}
            </Typography>
          </Box>

          {/* Location */}
          <Typography
            sx={{
              fontSize: "0.8125rem",
              color: "#767676",
              lineHeight: 1.4,
              mt: "2px",
            }}
          >
            {professional.city}
          </Typography>

          {/* Star rating row */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: "4px",
              mt: "4px",
            }}
          >
            <Box
              component="span"
              sx={{
                display: "inline-flex",
                alignItems: "center",
                fontSize: "0.875rem",
                lineHeight: 1,
              }}
            >
              {Array.from({ length: fullStars }).map((_, i) => (
                <Box
                  component="span"
                  key={`full-${i}`}
                  sx={{ color: "#f5a623" }}
                >
                  &#9733;
                </Box>
              ))}
              {hasHalfStar && (
                <Box component="span" sx={{ color: "#f5a623" }}>
                  &#9733;
                </Box>
              )}
              {Array.from({ length: emptyStars }).map((_, i) => (
                <Box
                  component="span"
                  key={`empty-${i}`}
                  sx={{ color: "#ddd" }}
                >
                  &#9733;
                </Box>
              ))}
            </Box>
            <Typography
              sx={{
                fontSize: "0.8125rem",
                color: "#1e1e1e",
                fontWeight: 600,
                lineHeight: 1,
              }}
            >
              {professional.rating}
            </Typography>
            <Typography
              sx={{
                fontSize: "0.8125rem",
                color: "#767676",
                lineHeight: 1,
              }}
            >
              ({professional.reviewCount})
            </Typography>
          </Box>

          {/* Badges */}
          <Box
            sx={{
              display: "flex",
              gap: "6px",
              mt: "6px",
              flexWrap: "wrap",
            }}
          >
            {professional.badges.slice(0, 2).map((badge) => (
              <Box
                key={badge}
                component="span"
                sx={{
                  fontSize: "0.75rem",
                  lineHeight: 1,
                  border: "1px solid #e0dcd4",
                  borderRadius: "9999px",
                  px: "8px",
                  py: "4px",
                  color: "#555",
                  whiteSpace: "nowrap",
                }}
              >
                {badge}
              </Box>
            ))}
          </Box>

          {/* Short bio */}
          <Typography
            sx={{
              fontSize: "0.875rem",
              color: "#555",
              lineHeight: 1.5,
              mt: "6px",
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {professional.shortBio}
          </Typography>
        </Box>

        {/* Favorite heart icon - absolute top-right */}
        <IconButton
          onClick={handleFavorite}
          sx={{
            position: "absolute",
            top: "8px",
            right: "8px",
            p: "4px",
            color: isFavorited ? "#e74c3c" : "#bbb",
            "&:hover": {
              bgcolor: "rgba(0,0,0,0.04)",
            },
          }}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill={isFavorited ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </IconButton>
      </Box>
    </motion.div>
  );
}

export default ProfessionalCard;
