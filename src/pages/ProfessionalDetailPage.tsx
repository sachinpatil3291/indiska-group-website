import { useParams, Link } from "react-router-dom";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import Stack from "@mui/material/Stack";
import { getProfessionalById } from "../data/professionals";
import type { Professional } from "../data/professionals";

function renderStars(rating: number) {
  const full = Math.floor(rating);
  const empty = 5 - full;
  return (
    <Box component="span" sx={{ color: "#f5a623", fontSize: "inherit", letterSpacing: "2px" }}>
      {"★".repeat(full)}
      {"☆".repeat(empty)}
    </Box>
  );
}

export default function ProfessionalDetailPage() {
  const { id } = useParams<{ id: string }>();
  const professional: Professional | undefined = getProfessionalById(id || "");

  if (!professional) {
    return (
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: '"DM Sans", sans-serif',
          gap: 3,
        }}
      >
        <Typography
          variant="h4"
          sx={{
            fontFamily: '"Plus Jakarta Sans", sans-serif',
            fontWeight: 700,
            color: "#1E1E1E",
          }}
        >
          Professional not found
        </Typography>
        <Link
          to="/browse"
          style={{
            color: "#1b6a50",
            fontSize: "1rem",
            fontWeight: 600,
            textDecoration: "underline",
          }}
        >
          Back to browse
        </Link>
      </Box>
    );
  }

  const firstName = professional.name.split(" ")[0];

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "white",
        fontFamily: '"DM Sans", sans-serif',
      }}
    >
      <Box
        sx={{
          maxWidth: 1200,
          mx: "auto",
          px: 4,
          py: 6,
          display: "flex",
          gap: 5,
          alignItems: "flex-start",
          flexDirection: { xs: "column", md: "row" },
        }}
      >
        {/* ==================== LEFT COLUMN ==================== */}
        <Box sx={{ flex: 1, minWidth: 0 }}>
          {/* ---------- Hero Section ---------- */}
          <Box sx={{ mb: 4 }}>
            <Box
              component="img"
              src={professional.image}
              alt={professional.name}
              sx={{
                width: "100%",
                maxHeight: 360,
                borderRadius: "20px",
                objectFit: "cover",
                display: "block",
                mb: 3,
              }}
            />

            <Typography
              variant="h2"
              sx={{
                fontFamily: '"Plus Jakarta Sans", sans-serif',
                fontWeight: 700,
                fontSize: "2rem",
                lineHeight: "2.5rem",
                color: "#1E1E1E",
                mb: 1.5,
              }}
            >
              {professional.name}
            </Typography>

            <Box sx={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: 1.5 }}>
              <Typography
                sx={{
                  fontSize: "0.95rem",
                  color: "#767676",
                  fontWeight: 400,
                }}
              >
                {professional.location}
              </Typography>
              {professional.badges.map((badge) => (
                <Box
                  key={badge}
                  sx={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 0.5,
                    fontSize: "0.85rem",
                    color: "#1b6a50",
                    fontWeight: 500,
                  }}
                >
                  <Box component="span" sx={{ fontSize: "0.85rem" }}>
                    ✓
                  </Box>
                  {badge}
                </Box>
              ))}
            </Box>
          </Box>

          {/* ---------- Stats Bar ---------- */}
          <Box
            sx={{
              display: "flex",
              flexWrap: "wrap",
              gap: 4,
              bgcolor: "#f7f8f5",
              borderRadius: "16px",
              p: "20px",
              mb: 5,
            }}
          >
            {[
              { label: "Experience", value: professional.experience },
              { label: "Rate", value: professional.rate },
              { label: "Response time", value: professional.responseTime },
              { label: "Reviews", value: String(professional.reviewCount) },
            ].map((stat) => (
              <Box key={stat.label} sx={{ flex: "1 1 120px", minWidth: 100 }}>
                <Typography
                  sx={{
                    fontWeight: 700,
                    fontSize: "1rem",
                    lineHeight: "1.5rem",
                    color: "#1E1E1E",
                  }}
                >
                  {stat.value}
                </Typography>
                <Typography
                  sx={{
                    fontSize: "0.8rem",
                    color: "#767676",
                    fontWeight: 400,
                    mt: 0.25,
                  }}
                >
                  {stat.label}
                </Typography>
              </Box>
            ))}
          </Box>

          {/* ---------- About Section ---------- */}
          <Box sx={{ mb: 5 }}>
            <Typography
              variant="h5"
              sx={{
                fontFamily: '"Plus Jakarta Sans", sans-serif',
                fontWeight: 700,
                fontSize: "1.35rem",
                color: "#1E1E1E",
                mb: 2,
              }}
            >
              About {firstName}
            </Typography>
            <Typography
              variant="body1"
              sx={{
                fontSize: "1rem",
                lineHeight: "1.75rem",
                color: "#1E1E1E",
                fontWeight: 400,
              }}
            >
              {professional.bio}
            </Typography>
          </Box>

          {/* ---------- Qualifications Section ---------- */}
          <Box sx={{ mb: 5 }}>
            <Typography
              variant="h5"
              sx={{
                fontFamily: '"Plus Jakarta Sans", sans-serif',
                fontWeight: 700,
                fontSize: "1.35rem",
                color: "#1E1E1E",
                mb: 2,
              }}
            >
              Qualifications
            </Typography>

            <Typography
              sx={{
                fontSize: "0.95rem",
                color: "#767676",
                fontWeight: 500,
                mb: 1,
              }}
            >
              Education
            </Typography>
            <Typography
              sx={{
                fontSize: "1rem",
                lineHeight: "1.5rem",
                color: "#1E1E1E",
                fontWeight: 400,
                mb: 2.5,
              }}
            >
              {professional.education}
            </Typography>

            <Typography
              sx={{
                fontSize: "0.95rem",
                color: "#767676",
                fontWeight: 500,
                mb: 1,
              }}
            >
              Certifications &amp; Badges
            </Typography>
            <Stack spacing={1}>
              {professional.badges.map((badge) => (
                <Box
                  key={badge}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                  }}
                >
                  <Box
                    component="span"
                    sx={{ color: "#1b6a50", fontSize: "1rem", fontWeight: 700 }}
                  >
                    ✓
                  </Box>
                  <Typography
                    sx={{
                      fontSize: "1rem",
                      color: "#1E1E1E",
                      fontWeight: 400,
                    }}
                  >
                    {badge}
                  </Typography>
                </Box>
              ))}
            </Stack>
          </Box>

          {/* ---------- Specialties Section ---------- */}
          <Box sx={{ mb: 5 }}>
            <Typography
              variant="h5"
              sx={{
                fontFamily: '"Plus Jakarta Sans", sans-serif',
                fontWeight: 700,
                fontSize: "1.35rem",
                color: "#1E1E1E",
                mb: 2,
              }}
            >
              Specialties
            </Typography>
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1.5 }}>
              {professional.specialties.map((specialty) => (
                <Chip
                  key={specialty}
                  label={specialty}
                  variant="outlined"
                  sx={{
                    borderRadius: "9999px",
                    borderColor: "#e8e4dc",
                    color: "#1E1E1E",
                    fontSize: "0.9rem",
                    fontWeight: 400,
                    fontFamily: '"DM Sans", sans-serif',
                  }}
                />
              ))}
            </Box>
          </Box>

          {/* ---------- Availability Section ---------- */}
          <Box sx={{ mb: 5 }}>
            <Typography
              variant="h5"
              sx={{
                fontFamily: '"Plus Jakarta Sans", sans-serif',
                fontWeight: 700,
                fontSize: "1.35rem",
                color: "#1E1E1E",
                mb: 2,
              }}
            >
              Availability
            </Typography>

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: "repeat(7, 1fr)",
                gap: 1,
              }}
            >
              {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => (
                <Box
                  key={day}
                  sx={{
                    textAlign: "center",
                    bgcolor: "#f7f8f5",
                    borderRadius: "12px",
                    py: 2,
                    px: 1,
                  }}
                >
                  <Typography
                    sx={{
                      fontSize: "0.8rem",
                      fontWeight: 700,
                      color: "#1E1E1E",
                      mb: 0.25,
                    }}
                  >
                    {day}
                  </Typography>
                </Box>
              ))}
            </Box>
            <Typography
              sx={{
                fontSize: "0.9rem",
                color: "#767676",
                mt: 1.5,
                fontWeight: 400,
              }}
            >
              {professional.availability}
            </Typography>
          </Box>

          {/* ---------- Reviews Section ---------- */}
          <Box sx={{ mb: 5 }}>
            <Typography
              variant="h5"
              sx={{
                fontFamily: '"Plus Jakarta Sans", sans-serif',
                fontWeight: 700,
                fontSize: "1.35rem",
                color: "#1E1E1E",
                mb: 3,
              }}
            >
              Reviews
            </Typography>

            {/* Overall rating display */}
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 2,
                mb: 4,
              }}
            >
              <Typography
                sx={{
                  fontSize: "3rem",
                  fontWeight: 700,
                  color: "#1E1E1E",
                  lineHeight: 1,
                  fontFamily: '"Plus Jakarta Sans", sans-serif',
                }}
              >
                {professional.rating}
              </Typography>
              <Box>
                <Box sx={{ fontSize: "1.25rem" }}>
                  {renderStars(professional.rating)}
                </Box>
                <Typography
                  sx={{
                    fontSize: "0.85rem",
                    color: "#767676",
                    fontWeight: 400,
                    mt: 0.25,
                  }}
                >
                  {professional.reviewCount} reviews
                </Typography>
              </Box>
            </Box>

            {/* Individual reviews */}
            <Stack spacing={3}>
              {professional.reviews.map((review) => (
                <Box
                  key={review.id}
                  sx={{
                    borderBottom: "1px solid #e8e4dc",
                    pb: 3,
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      mb: 1,
                    }}
                  >
                    <Typography
                      sx={{
                        fontWeight: 700,
                        fontSize: "1rem",
                        color: "#1E1E1E",
                      }}
                    >
                      {review.author}
                    </Typography>
                    <Typography
                      sx={{
                        fontSize: "0.85rem",
                        color: "#767676",
                        fontWeight: 400,
                      }}
                    >
                      {review.date}
                    </Typography>
                  </Box>
                  <Box sx={{ fontSize: "0.95rem", mb: 1 }}>
                    {renderStars(review.rating)}
                  </Box>
                  <Typography
                    sx={{
                      fontSize: "1rem",
                      lineHeight: "1.65rem",
                      color: "#1E1E1E",
                      fontWeight: 400,
                    }}
                  >
                    {review.text}
                  </Typography>
                </Box>
              ))}
            </Stack>
          </Box>
        </Box>

        {/* ==================== RIGHT COLUMN (Sticky Sidebar) ==================== */}
        <Box
          sx={{
            width: { xs: "100%", md: 320 },
            flexShrink: 0,
            position: { md: "sticky" },
            top: { md: 100 },
            alignSelf: "flex-start",
          }}
        >
          {/* CTA Buttons */}
          <Button
            variant="contained"
            fullWidth
            sx={{
              bgcolor: "#1b6a50",
              "&:hover": { bgcolor: "#165842" },
              color: "white",
              borderRadius: "9999px",
              fontWeight: 700,
              fontSize: "1rem",
              py: 1.75,
              textTransform: "none",
              mb: 1.5,
              fontFamily: '"DM Sans", sans-serif',
            }}
          >
            Contact {firstName}
          </Button>

          <Button
            variant="outlined"
            fullWidth
            sx={{
              borderColor: "#e8e4dc",
              color: "#1E1E1E",
              borderRadius: "9999px",
              fontWeight: 700,
              fontSize: "1rem",
              py: 1.75,
              textTransform: "none",
              mb: 3,
              fontFamily: '"DM Sans", sans-serif',
              "&:hover": {
                borderColor: "#1b6a50",
                bgcolor: "transparent",
              },
            }}
          >
            Save
          </Button>

          {/* Quick stats card */}
          <Box
            sx={{
              border: "1px solid #e8e4dc",
              borderRadius: "16px",
              p: "20px",
              mb: 3,
            }}
          >
            <Stack spacing={2.5}>
              {[
                { label: "Rate", value: professional.rate },
                { label: "Experience", value: professional.experience },
                { label: "Response time", value: professional.responseTime },
              ].map((item) => (
                <Box key={item.label}>
                  <Typography
                    sx={{
                      fontSize: "0.8rem",
                      color: "#767676",
                      fontWeight: 500,
                      mb: 0.25,
                    }}
                  >
                    {item.label}
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: "1rem",
                      fontWeight: 700,
                      color: "#1E1E1E",
                    }}
                  >
                    {item.value}
                  </Typography>
                </Box>
              ))}
            </Stack>
          </Box>

          {/* Badges list */}
          <Box
            sx={{
              border: "1px solid #e8e4dc",
              borderRadius: "16px",
              p: "20px",
            }}
          >
            <Typography
              sx={{
                fontSize: "0.95rem",
                fontWeight: 700,
                color: "#1E1E1E",
                mb: 2,
              }}
            >
              Badges
            </Typography>
            <Stack spacing={1.5}>
              {professional.badges.map((badge) => (
                <Box
                  key={badge}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                  }}
                >
                  <Box
                    component="span"
                    sx={{ color: "#1b6a50", fontSize: "1rem", fontWeight: 700 }}
                  >
                    ✓
                  </Box>
                  <Typography
                    sx={{
                      fontSize: "0.9rem",
                      color: "#1E1E1E",
                      fontWeight: 400,
                    }}
                  >
                    {badge}
                  </Typography>
                </Box>
              ))}
            </Stack>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
