import { useParams, useNavigate } from "react-router-dom";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Grid from "@mui/material/Grid";
import InputBase from "@mui/material/InputBase";

const serviceData: Record<
  string,
  {
    title: string;
    subtitle: string;
    heroImages: string[];
    stats: { icon: string; text: string }[];
    professionals: {
      name: string;
      location: string;
      experience: string;
      rate: string;
      image: string;
      bio: string;
    }[];
  }
> = {
  "private-tutors": {
    title: "Find Trusted Private Tutors Near Me",
    subtitle: "Compare and hire the best private tutor to fit your needs.",
    heroImages: [
      "https://images.unsplash.com/photo-1580894732444-8ecded7900cd?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1529390079861-591de354faf5?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=600&auto=format&fit=crop",
    ],
    stats: [
      { icon: "🌐", text: "11,174 private tutors are listed on IndiskaCare" },
      { icon: "💰", text: "The average post rate is ₹2,100/hr as of May 2026" },
      {
        icon: "⭐",
        text: "The average star rating for rated private tutors is 4.8",
      },
    ],
    professionals: [
      {
        name: "Ananya S.",
        location: "Koramangala, Bangalore",
        experience: "7 years experience",
        rate: "₹1,800/hr",
        image:
          "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?q=80&w=400&auto=format&fit=crop",
        bio: "Empowering students to reach their full potential is at the heart of my teaching practice. With seven years of experience and a graduate degree, I specialize in English, Special Education, and developing effective study skills for learners from elementary school through the college level. I hold training in individualized...",
      },
      {
        name: "Rohan M.",
        location: "Bandra West, Mumbai",
        experience: "5 years experience",
        rate: "₹2,200/hr",
        image:
          "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=400&auto=format&fit=crop",
        bio: "Passionate about making complex concepts simple and accessible. I specialize in Mathematics and Physics for competitive exam preparation including IIT-JEE and NEET. My students have consistently shown remarkable improvement in their scores and confidence...",
      },
    ],
  },
  "special-needs-tutors": {
    title: "Find Trusted Special Needs Tutors Near Me",
    subtitle:
      "Compare and hire the best special needs tutor to fit your needs.",
    heroImages: [
      "https://images.unsplash.com/photo-1580894732444-8ecded7900cd?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1529390079861-591de354faf5?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=600&auto=format&fit=crop",
    ],
    stats: [
      {
        icon: "🌐",
        text: "3,240 special needs tutors are listed on IndiskaCare",
      },
      { icon: "💰", text: "The average post rate is ₹2,500/hr as of May 2026" },
      {
        icon: "⭐",
        text: "The average star rating for rated special needs tutors is 4.9",
      },
    ],
    professionals: [
      {
        name: "Meera K.",
        location: "Indiranagar, Bangalore",
        experience: "10 years experience",
        rate: "₹2,500/hr",
        image:
          "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400&auto=format&fit=crop",
        bio: "Certified special education teacher with a decade of experience working with children on the autism spectrum, ADHD, and learning disabilities. I create individualized learning plans that build confidence and foster independence...",
      },
    ],
  },
};

function getDefaultData(slug: string) {
  const title = slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
  return {
    title: `Find Trusted ${title} Near Me`,
    subtitle: `Compare and hire the best ${title.toLowerCase()} to fit your needs.`,
    heroImages: [
      "https://images.unsplash.com/photo-1580894732444-8ecded7900cd?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1529390079861-591de354faf5?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=600&auto=format&fit=crop",
    ],
    stats: [
      {
        icon: "🌐",
        text: `Thousands of ${title.toLowerCase()} are listed on IndiskaCare`,
      },
      { icon: "💰", text: "Competitive rates available" },
      { icon: "⭐", text: "Average rating of 4.7 across all professionals" },
    ],
    professionals: [
      {
        name: "Priya M.",
        location: "HSR Layout, Bangalore",
        experience: "5 years experience",
        rate: "₹1,500/hr",
        image:
          "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?q=80&w=400&auto=format&fit=crop",
        bio: "Dedicated professional with years of experience providing high-quality services. I pride myself on reliability, attention to detail, and building lasting relationships with my clients...",
      },
    ],
  };
}

export default function ServiceListingPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const data = serviceData[slug || ""] || getDefaultData(slug || "service");

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "white",
        fontFamily: '"DM Sans", sans-serif',
      }}
    >
      {/* Hero Section */}
      <Box
        component="section"
        sx={{ maxWidth: 1200, mx: "auto", px: 4, pt: 8, pb: 10 }}
      >
        <Grid container spacing={6} sx={{ alignItems: "center" }}>
          <Grid size={{ xs: 12, lg: 6 }}>
            <Typography
              variant="h1"
              sx={{
                fontSize: "4rem",
                lineHeight: "4.5rem",
                fontWeight: 550,
                letterSpacing: "-0.125rem",
                color: "#1E1E1E",
                fontFamily: '"Plus Jakarta Sans", sans-serif',
                mb: 4,
              }}
            >
              {data.title}
            </Typography>

            <Typography
              sx={{
                fontSize: "1rem",
                lineHeight: "1.5rem",
                fontWeight: 400,
                color: "#1E1E1E",
                mb: 4,
              }}
            >
              {data.subtitle}
            </Typography>

            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                border: "1px solid #c5c5c5",
                borderRadius: "9999px",
                px: "20px",
                py: "12px",
                width: "100%",
                maxWidth: 380,
                mb: 2,
              }}
            >
              <Box
                component="span"
                sx={{ color: "#767676", mr: 1.5, fontSize: "18px" }}
              >
                📍
              </Box>
              <InputBase
                placeholder="ZIP code"
                sx={{
                  flex: 1,
                  fontSize: "1rem",
                  color: "#1E1E1E",
                  "& input::placeholder": {
                    color: "#767676",
                    opacity: 1,
                  },
                }}
              />
            </Box>

            <Button
              variant="contained"
              onClick={() =>
                navigate(
                  `/browse?category=${encodeURIComponent(
                    slug
                      ?.split("-")
                      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
                      .join(" ") || "",
                  )}`,
                )
              }
              sx={{
                width: "100%",
                maxWidth: 380,
                bgcolor: "#1b6a50",
                "&:hover": { bgcolor: "#165842" },
                color: "white",
                fontSize: "1rem",
                fontWeight: 700,
                borderRadius: "9999px",
                py: 2,
                mb: 3,
                textTransform: "none",
              }}
            >
              Get started
            </Button>

            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
                fontSize: "1rem",
                lineHeight: "1.5rem",
                color: "#1E1E1E",
              }}
            >
              <Box component="span" sx={{ color: "#1b6a50", fontSize: "16px" }}>
                ✓
              </Box>
              <Box component="span" sx={{ fontWeight: 400 }}>
                All caregivers with this badge are background checked.
              </Box>
              <Box
                component="span"
                sx={{
                  color: "#1b6a50",
                  textDecoration: "underline",
                  cursor: "pointer",
                  fontWeight: 400,
                }}
              >
                Learn more
              </Box>
            </Box>
          </Grid>

          <Grid size={{ xs: 12, lg: 6 }}>
            <Box
              sx={{
                position: "relative",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Box sx={{ position: "relative", width: 420, height: 320 }}>
                <Box
                  sx={{
                    position: "absolute",
                    top: 0,
                    left: 60,
                    width: 260,
                    height: 260,
                    borderRadius: "24px",
                    overflow: "hidden",
                    boxShadow:
                      "0 20px 25px -5px rgba(0,0,0,0.1), 0 8px 10px -6px rgba(0,0,0,0.1)",
                  }}
                >
                  <Box
                    component="img"
                    src={data.heroImages[1]}
                    alt=""
                    sx={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </Box>
                <Box
                  sx={{
                    position: "absolute",
                    top: -20,
                    left: -10,
                    width: 100,
                    height: 100,
                    borderRadius: "50%",
                    overflow: "hidden",
                    boxShadow:
                      "0 10px 15px -3px rgba(0,0,0,0.1), 0 4px 6px -4px rgba(0,0,0,0.1)",
                    bgcolor: "#f5d5c8",
                  }}
                >
                  <Box
                    component="img"
                    src={data.heroImages[0]}
                    alt=""
                    sx={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </Box>
                <Box
                  sx={{
                    position: "absolute",
                    bottom: 0,
                    right: 0,
                    width: 120,
                    height: 120,
                    borderRadius: "20px",
                    overflow: "hidden",
                    boxShadow:
                      "0 10px 15px -3px rgba(0,0,0,0.1), 0 4px 6px -4px rgba(0,0,0,0.1)",
                  }}
                >
                  <Box
                    component="img"
                    src={data.heroImages[2]}
                    alt=""
                    sx={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </Box>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Box>

      {/* Divider */}
      <Box sx={{ borderTop: "1px solid #e8e4dc" }} />

      {/* Available Now Section */}
      <Box component="section" sx={{ bgcolor: "#f7f5f0", py: 8 }}>
        <Box sx={{ maxWidth: 1200, mx: "auto", px: 4 }}>
          <Typography
            variant="h2"
            sx={{
              fontSize: "2rem",
              lineHeight: "2.5rem",
              fontWeight: 550,
              letterSpacing: "-0.06rem",
              color: "#1E1E1E",
              fontFamily: '"Plus Jakarta Sans", sans-serif',
              mb: 3,
            }}
          >
            Available Now!
          </Typography>

          <Box sx={{ mb: 4 }}>
            <Box
              sx={{
                display: "inline-flex",
                alignItems: "center",
                border: "1px solid #c5c5c5",
                borderRadius: "9999px",
                px: 2,
                py: 1.25,
                bgcolor: "white",
              }}
            >
              <Box
                component="span"
                sx={{ color: "#767676", mr: 1, fontSize: "14px" }}
              >
                📍
              </Box>
              <Typography
                sx={{
                  fontSize: "1rem",
                  lineHeight: "1.5rem",
                  color: "#767676",
                }}
              >
                City, State
              </Typography>
              <Box
                component="span"
                sx={{ ml: 1.5, fontSize: "12px", color: "#767676" }}
              >
                ▾
              </Box>
            </Box>
          </Box>

          <Grid container spacing={4}>
            {/* Professional Cards */}
            <Grid size={{ xs: 12, lg: 8 }}>
              <Stack spacing={3}>
                {data.professionals.map((pro) => (
                  <Box
                    key={pro.name}
                    sx={{
                      bgcolor: "white",
                      borderRadius: "16px",
                      border: "1px solid #e8e4dc",
                      p: 3,
                      boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
                    }}
                  >
                    <Box sx={{ display: "flex", gap: 2.5, mb: 2.5 }}>
                      <Box
                        component="img"
                        src={pro.image}
                        alt={pro.name}
                        sx={{
                          width: 100,
                          height: 100,
                          borderRadius: "12px",
                          objectFit: "cover",
                          flexShrink: 0,
                        }}
                      />

                      <Box sx={{ flex: 1, minWidth: 0 }}>
                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "flex-start",
                            justifyContent: "space-between",
                          }}
                        >
                          <Box>
                            <Box
                              sx={{
                                display: "flex",
                                alignItems: "center",
                                gap: 1,
                              }}
                            >
                              <Box
                                component="span"
                                sx={{
                                  fontSize: "1rem",
                                  lineHeight: "1.5rem",
                                  fontWeight: 700,
                                  color: "#1E1E1E",
                                }}
                              >
                                {pro.name}
                              </Box>
                              <Box
                                component="span"
                                sx={{ color: "#1b6a50", fontSize: "14px" }}
                              >
                                ✓
                              </Box>
                              <Box
                                component="span"
                                sx={{ color: "#1b6a50", fontSize: "14px" }}
                              >
                                ✓
                              </Box>
                            </Box>
                            <Typography
                              sx={{
                                fontSize: "1rem",
                                lineHeight: "1.5rem",
                                fontWeight: 400,
                                color: "#1E1E1E",
                                mt: 0.5,
                              }}
                            >
                              {pro.location}
                            </Typography>
                            <Typography
                              sx={{
                                fontSize: "1rem",
                                lineHeight: "1.5rem",
                                fontWeight: 400,
                                color: "#1E1E1E",
                              }}
                            >
                              {pro.experience}
                            </Typography>
                          </Box>

                          <Box sx={{ textAlign: "right", flexShrink: 0 }}>
                            <Typography
                              sx={{
                                fontSize: "1rem",
                                lineHeight: "1.5rem",
                                fontWeight: 400,
                                color: "#767676",
                              }}
                            >
                              from
                            </Typography>
                            <Typography
                              sx={{
                                fontSize: "1rem",
                                lineHeight: "1.5rem",
                                fontWeight: 700,
                                color: "#1E1E1E",
                              }}
                            >
                              {pro.rate}
                            </Typography>
                          </Box>
                        </Box>
                      </Box>
                    </Box>

                    <Typography
                      sx={{
                        fontSize: "1rem",
                        lineHeight: "1.5rem",
                        fontWeight: 400,
                        color: "#1E1E1E",
                        mb: 1.5,
                      }}
                    >
                      {pro.bio}
                    </Typography>

                    <Box
                      component="button"
                      onClick={() => navigate("/browse")}
                      sx={{
                        background: "none",
                        border: "none",
                        padding: 0,
                        color: "#1b6a50",
                        fontSize: "1rem",
                        lineHeight: "1.5rem",
                        fontWeight: 400,
                        textDecoration: "underline",
                        cursor: "pointer",
                        mb: 2,
                        fontFamily: "inherit",
                      }}
                    >
                      read more
                    </Box>

                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        pt: 1.5,
                        borderTop: "1px solid #eee9e2",
                      }}
                    >
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: 0.5,
                          fontSize: "1rem",
                          lineHeight: "1.5rem",
                          fontWeight: 400,
                          color: "#767676",
                        }}
                      >
                        <Box component="span">✦</Box>
                        <Box
                          component="span"
                          sx={{ textDecoration: "underline" }}
                        >
                          Assisted bio
                        </Box>
                      </Box>
                      <Button
                        variant="contained"
                        onClick={() => navigate("/browse")}
                        sx={{
                          bgcolor: "#1b6a50",
                          "&:hover": { bgcolor: "#165842" },
                          color: "white",
                          fontSize: "1rem",
                          lineHeight: "1.5rem",
                          fontWeight: 700,
                          borderRadius: "9999px",
                          px: 4,
                          py: 1.25,
                          textTransform: "none",
                        }}
                      >
                        See profile
                      </Button>
                    </Box>
                  </Box>
                ))}
              </Stack>
            </Grid>

            {/* Stats Sidebar */}
            <Grid size={{ xs: 12, lg: 4 }}>
              <Stack spacing={2.5}>
                {data.stats.map((stat) => (
                  <Box
                    key={stat.text}
                    sx={{ display: "flex", alignItems: "flex-start", gap: 2 }}
                  >
                    <Box
                      sx={{
                        width: 48,
                        height: 48,
                        borderRadius: "50%",
                        bgcolor: "#eef6f1",
                        border: "1px solid #d4e8dc",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "20px",
                        flexShrink: 0,
                      }}
                    >
                      {stat.icon}
                    </Box>
                    <Typography
                      sx={{
                        fontSize: "1rem",
                        lineHeight: "1.5rem",
                        color: "#1E1E1E",
                        fontWeight: 400,
                        pt: 0.5,
                      }}
                    >
                      {stat.text}
                    </Typography>
                  </Box>
                ))}
              </Stack>
            </Grid>
          </Grid>
        </Box>
      </Box>
    </Box>
  );
}
