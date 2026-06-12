import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import { Link } from "react-router-dom";
import type { Professional } from "../data/professionals";

interface ProfessionalPreviewProps {
  professional: Professional;
}

const StarIcon = ({ filled }: { filled: boolean }) => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill={filled ? "#f5a623" : "none"}
    stroke="#f5a623"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);

const CheckIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="#1b6a50"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

function StarRating({ rating }: { rating: number }) {
  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: "2px" }}>
      {[1, 2, 3, 4, 5].map((star) => (
        <StarIcon key={star} filled={star <= Math.round(rating)} />
      ))}
    </Box>
  );
}

function StatItem({ value, label }: { value: string; label: string }) {
  return (
    <Box sx={{ textAlign: "center", minWidth: 0 }}>
      <Typography
        sx={{
          fontFamily: '"DM Sans", sans-serif',
          fontSize: "0.9375rem",
          fontWeight: 700,
          color: "#1E1E1E",
          lineHeight: 1.3,
        }}
      >
        {value}
      </Typography>
      <Typography
        sx={{
          fontFamily: '"DM Sans", sans-serif',
          fontSize: "0.75rem",
          color: "#767676",
          lineHeight: 1.3,
        }}
      >
        {label}
      </Typography>
    </Box>
  );
}

export default function ProfessionalPreview({
  professional,
}: ProfessionalPreviewProps) {
  return (
    <Box
      sx={{
        position: "sticky",
        top: 100,
        bgcolor: "white",
        border: "1px solid #e8e4dc",
        borderRadius: "20px",
        p: "24px",
        maxHeight: "calc(100vh - 120px)",
        overflowY: "auto",
        scrollbarWidth: "thin",
      }}
    >
      {/* Photo */}
      <Box
        component="img"
        src={professional.image}
        alt={professional.name}
        sx={{
          width: "100%",
          height: 240,
          borderRadius: "16px",
          objectFit: "cover",
          display: "block",
        }}
      />

      {/* Name */}
      <Typography
        component="h3"
        sx={{
          fontFamily: '"Plus Jakarta Sans", sans-serif',
          fontSize: "1.375rem",
          fontWeight: 700,
          color: "#1E1E1E",
          mt: "16px",
          mb: "4px",
          lineHeight: 1.3,
        }}
      >
        {professional.name}
      </Typography>

      {/* Location + experience */}
      <Typography
        sx={{
          fontFamily: '"DM Sans", sans-serif',
          fontSize: "0.875rem",
          color: "#767676",
          mb: "16px",
          lineHeight: 1.5,
        }}
      >
        {professional.location} &middot; {professional.experience}
      </Typography>

      {/* Stats row */}
      <Box
        sx={{
          display: "flex",
          gap: "24px",
          justifyContent: "space-between",
          mb: "20px",
          flexWrap: "wrap",
        }}
      >
        <StatItem value={professional.rate} label="Rate" />
        <StatItem value={professional.experience} label="Experience" />
        <StatItem
          value={professional.responseTime.replace("Responds within ", "")}
          label="Response"
        />
        <StatItem
          value={String(professional.reviewCount)}
          label="Reviews"
        />
      </Box>

      {/* CTA Button */}
      <Button
        fullWidth
        sx={{
          bgcolor: "#1b6a50",
          color: "#fff",
          borderRadius: "9999px",
          py: "14px",
          fontFamily: '"DM Sans", sans-serif',
          fontSize: "0.9375rem",
          fontWeight: 700,
          textTransform: "none",
          mb: "24px",
          "&:hover": {
            bgcolor: "#165842",
          },
        }}
      >
        Contact {professional.name.split(" ")[0]}
      </Button>

      {/* Education */}
      <Box sx={{ mb: "20px" }}>
        <Typography
          sx={{
            fontFamily: '"DM Sans", sans-serif',
            fontSize: "0.8125rem",
            fontWeight: 700,
            color: "#1E1E1E",
            mb: "4px",
            textTransform: "uppercase",
            letterSpacing: "0.5px",
          }}
        >
          Education
        </Typography>
        <Typography
          sx={{
            fontFamily: '"DM Sans", sans-serif',
            fontSize: "0.875rem",
            color: "#1E1E1E",
            lineHeight: 1.5,
          }}
        >
          {professional.education}
        </Typography>
      </Box>

      {/* Specialties */}
      <Box sx={{ mb: "20px" }}>
        <Typography
          sx={{
            fontFamily: '"DM Sans", sans-serif',
            fontSize: "0.8125rem",
            fontWeight: 700,
            color: "#1E1E1E",
            mb: "8px",
            textTransform: "uppercase",
            letterSpacing: "0.5px",
          }}
        >
          Specialties
        </Typography>
        <Box sx={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
          {professional.specialties.map((specialty) => (
            <Chip
              key={specialty}
              label={specialty}
              variant="outlined"
              sx={{
                borderRadius: "9999px",
                fontFamily: '"DM Sans", sans-serif',
                fontSize: "0.75rem",
                borderColor: "#e8e4dc",
                color: "#1E1E1E",
                height: "auto",
                "& .MuiChip-label": {
                  py: "4px",
                  px: "10px",
                },
              }}
            />
          ))}
        </Box>
      </Box>

      {/* Badges */}
      <Box sx={{ mb: "20px" }}>
        <Typography
          sx={{
            fontFamily: '"DM Sans", sans-serif',
            fontSize: "0.8125rem",
            fontWeight: 700,
            color: "#1E1E1E",
            mb: "8px",
            textTransform: "uppercase",
            letterSpacing: "0.5px",
          }}
        >
          Badges
        </Typography>
        <Box sx={{ display: "flex", flexDirection: "column", gap: "6px" }}>
          {professional.badges.map((badge) => (
            <Box
              key={badge}
              sx={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              <CheckIcon />
              <Typography
                sx={{
                  fontFamily: '"DM Sans", sans-serif',
                  fontSize: "0.875rem",
                  color: "#1b6a50",
                  fontWeight: 500,
                }}
              >
                {badge}
              </Typography>
            </Box>
          ))}
        </Box>
      </Box>

      {/* Reviews */}
      {professional.reviews.length > 0 && (
        <Box sx={{ mb: "20px" }}>
          <Typography
            sx={{
              fontFamily: '"DM Sans", sans-serif',
              fontSize: "0.8125rem",
              fontWeight: 700,
              color: "#1E1E1E",
              mb: "12px",
              textTransform: "uppercase",
              letterSpacing: "0.5px",
            }}
          >
            Reviews
          </Typography>
          <Box sx={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {professional.reviews.slice(0, 2).map((review) => (
              <Box key={review.id}>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    mb: "4px",
                  }}
                >
                  <Typography
                    sx={{
                      fontFamily: '"DM Sans", sans-serif',
                      fontSize: "0.8125rem",
                      fontWeight: 600,
                      color: "#1E1E1E",
                    }}
                  >
                    {review.author}
                  </Typography>
                  <StarRating rating={review.rating} />
                </Box>
                <Typography
                  sx={{
                    fontFamily: '"DM Sans", sans-serif',
                    fontSize: "0.8125rem",
                    color: "#767676",
                    lineHeight: 1.5,
                  }}
                >
                  {review.text}
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>
      )}

      {/* See full profile link */}
      <Box sx={{ textAlign: "center" }}>
        <Typography
          component={Link}
          to={`/professionals/${professional.id}`}
          sx={{
            fontFamily: '"DM Sans", sans-serif',
            fontSize: "0.875rem",
            fontWeight: 600,
            color: "#1b6a50",
            textDecoration: "none",
            "&:hover": {
              textDecoration: "underline",
            },
          }}
        >
          See full profile
        </Typography>
      </Box>
    </Box>
  );
}
