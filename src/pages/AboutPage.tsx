import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Grid from "@mui/material/Grid";
import Chip from "@mui/material/Chip";
import Avatar from "@mui/material/Avatar";
import LightbulbIcon from "@mui/icons-material/Lightbulb";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import BuildIcon from "@mui/icons-material/Build";
import Diversity3Icon from "@mui/icons-material/Diversity3";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

const MotionBox = motion.create(Box);
const MotionCard = motion.create(Card);

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.7,
      ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number],
    },
  }),
};

const GREEN = "#0d9488";

const stats = [
  { value: "500+", label: "Engineers" },
  { value: "200+", label: "Clients" },
  { value: "35+", label: "Countries" },
  { value: "8+", label: "Years" },
];

const coreValues = [
  {
    title: "Innovation First",
    description: "Pushing boundaries with cutting-edge technology",
    icon: <LightbulbIcon sx={{ fontSize: 36, color: GREEN }} />,
  },
  {
    title: "Client Success",
    description: "Your success is our success",
    icon: <EmojiEventsIcon sx={{ fontSize: 36, color: GREEN }} />,
  },
  {
    title: "Engineering Excellence",
    description: "Quality code, quality outcomes",
    icon: <BuildIcon sx={{ fontSize: 36, color: GREEN }} />,
  },
  {
    title: "Collaborative Spirit",
    description: "Diverse teams, united mission",
    icon: <Diversity3Icon sx={{ fontSize: 36, color: GREEN }} />,
  },
];

const leadership = [
  { name: "Ankita Raut", title: "CEO & Founder", initials: "AR" },
  { name: "Sachin", title: "CTO", initials: "SP" },
];

export default function AboutPage() {
  return (
    <Box sx={{ bgcolor: "#fafafa", minHeight: "100vh" }}>
      {/* Hero Section */}
      <Box
        sx={{
          bgcolor: "#fff",
          pt: { xs: 5, md: 6 },
          pb: { xs: 5, md: 7 },
          borderBottom: "1px solid",
          borderColor: "grey.200",
        }}
      >
        <Container maxWidth="lg">
          <MotionBox
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            custom={0}
            sx={{ textAlign: "center", maxWidth: 720, mx: "auto" }}
          >
            <Chip
              label="About Us"
              sx={{
                mb: 3,
                bgcolor: "#f0fdf4",
                color: GREEN,
                fontWeight: 600,
                fontSize: "0.85rem",
                border: `1px solid ${GREEN}33`,
              }}
            />
            <Typography
              variant="h2"
              sx={{
                fontWeight: 800,
                fontSize: { xs: "2.25rem", md: "3.25rem" },
                lineHeight: 1.15,
                color: "#0f172a",
                mb: 3,
              }}
            >
              About Indiska Technologies
            </Typography>
            <Typography
              variant="h6"
              sx={{
                color: "grey.600",
                fontWeight: 400,
                fontSize: { xs: "1.05rem", md: "1.25rem" },
                lineHeight: 1.7,
                maxWidth: 600,
                mx: "auto",
              }}
            >
              We are on a mission to empower businesses worldwide with
              innovative technology solutions that drive growth, efficiency, and
              lasting impact.
            </Typography>
          </MotionBox>
        </Container>
      </Box>

      {/* Stats Bar */}
      <Box sx={{ bgcolor: GREEN, py: { xs: 4, md: 5 } }}>
        <Container maxWidth="lg">
          <Grid container spacing={4} sx={{ textAlign: "center" }}>
            {stats.map((stat, i) => (
              <Grid key={stat.label} size={{ xs: 6, md: 3 }}>
                <MotionBox
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUp}
                  custom={i}
                >
                  <Typography
                    sx={{
                      fontWeight: 800,
                      fontSize: { xs: "2rem", md: "2.75rem" },
                      color: "#fff",
                      lineHeight: 1.2,
                    }}
                  >
                    {stat.value}
                  </Typography>
                  <Typography
                    sx={{
                      color: "rgba(255,255,255,0.85)",
                      fontWeight: 500,
                      fontSize: "1rem",
                      mt: 0.5,
                    }}
                  >
                    {stat.label}
                  </Typography>
                </MotionBox>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Our Story */}
      <Box sx={{ py: { xs: 5, md: 7 }, bgcolor: "#fff" }}>
        <Container maxWidth="md">
          <MotionBox
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            custom={0}
            sx={{ textAlign: "center", mb: 5 }}
          >
            <Chip
              label="Our Story"
              sx={{
                mb: 2,
                bgcolor: "#f0fdf4",
                color: GREEN,
                fontWeight: 600,
                fontSize: "0.85rem",
                border: `1px solid ${GREEN}33`,
              }}
            />
            <Typography
              variant="h3"
              sx={{
                fontWeight: 800,
                fontSize: { xs: "1.85rem", md: "2.5rem" },
                color: "#0f172a",
              }}
            >
              From Pune to the World
            </Typography>
          </MotionBox>
          <MotionBox
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            custom={1}
          >
            <Typography
              sx={{
                color: "grey.700",
                fontSize: { xs: "1rem", md: "1.1rem" },
                lineHeight: 1.85,
                mb: 3,
              }}
            >
              Founded in 2026 in the heart of Pune, Indiska Technologies began
              with a small but passionate team of engineers who believed that
              world-class software development shouldn&apos;t be limited by
              geography. What started as a consulting practice serving local
              startups quickly evolved into a full-service technology partner
              trusted by enterprises across continents. Our founders combined
              deep technical expertise with a relentless focus on client
              outcomes, building a culture where engineering excellence and
              business impact go hand in hand.
            </Typography>
            <Typography
              sx={{
                color: "grey.700",
                fontSize: { xs: "1rem", md: "1.1rem" },
                lineHeight: 1.85,
              }}
            >
              Today, Indiska Technologies serves over 100 clients across 10+
              countries, with engineering centers in Pune and Mumbai. From
              AI-powered platforms to cloud-native architectures, we help
              organizations of every size navigate digital transformation with
              confidence. Our team of 500+ engineers brings together diverse
              perspectives and deep domain expertise, making us the technology
              partner of choice for companies that refuse to settle for anything
              less than exceptional.
            </Typography>
          </MotionBox>
        </Container>
      </Box>

      {/* Core Values */}
      <Box sx={{ py: { xs: 5, md: 7 }, bgcolor: "#fafafa" }}>
        <Container maxWidth="lg">
          <MotionBox
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            custom={0}
            sx={{ textAlign: "center", mb: 6 }}
          >
            <Chip
              label="What We Stand For"
              sx={{
                mb: 2,
                bgcolor: "#f0fdf4",
                color: GREEN,
                fontWeight: 600,
                fontSize: "0.85rem",
                border: `1px solid ${GREEN}33`,
              }}
            />
            <Typography
              variant="h3"
              sx={{
                fontWeight: 800,
                fontSize: { xs: "1.85rem", md: "2.5rem" },
                color: "#0f172a",
              }}
            >
              Core Values
            </Typography>
          </MotionBox>
          <Grid container spacing={3}>
            {coreValues.map((value, i) => (
              <Grid key={value.title} size={{ xs: 12, sm: 6, md: 3 }}>
                <MotionCard
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUp}
                  custom={i}
                  elevation={0}
                  sx={{
                    height: "100%",
                    borderRadius: 3,
                    border: "1px solid",
                    borderColor: "grey.200",
                    bgcolor: "#fff",
                    transition: "box-shadow 0.3s ease, border-color 0.3s ease",
                    "&:hover": {
                      boxShadow: "0 8px 30px rgba(0,0,0,0.08)",
                      borderColor: GREEN,
                    },
                  }}
                >
                  <CardContent sx={{ p: 4, textAlign: "center" }}>
                    <Box
                      sx={{
                        width: 64,
                        height: 64,
                        borderRadius: "50%",
                        bgcolor: "#f0fdf4",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        mx: "auto",
                        mb: 2.5,
                      }}
                    >
                      {value.icon}
                    </Box>
                    <Typography
                      variant="h6"
                      sx={{ fontWeight: 700, color: "#0f172a", mb: 1 }}
                    >
                      {value.title}
                    </Typography>
                    <Typography
                      sx={{
                        color: "grey.600",
                        fontSize: "0.95rem",
                        lineHeight: 1.6,
                      }}
                    >
                      {value.description}
                    </Typography>
                  </CardContent>
                </MotionCard>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Leadership Team */}
      <Box sx={{ py: { xs: 5, md: 7 }, bgcolor: "#fff" }}>
        <Container maxWidth="lg">
          <MotionBox
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            custom={0}
            sx={{ textAlign: "center", mb: 6 }}
          >
            <Chip
              label="The People Behind Indiska"
              sx={{
                mb: 2,
                bgcolor: "#f0fdf4",
                color: GREEN,
                fontWeight: 600,
                fontSize: "0.85rem",
                border: `1px solid ${GREEN}33`,
              }}
            />
            <Typography
              variant="h3"
              sx={{
                fontWeight: 800,
                fontSize: { xs: "1.85rem", md: "2.5rem" },
                color: "#0f172a",
              }}
            >
              Leadership Team
            </Typography>
          </MotionBox>
          <Grid container spacing={3} sx={{ justifyContent: "center" }}>
            {leadership.map((member, i) => (
              <Grid key={member.name} size={{ xs: 6, sm: 4, md: 3 }}>
                <MotionCard
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUp}
                  custom={i}
                  elevation={0}
                  sx={{
                    height: "100%",
                    borderRadius: 3,
                    border: "1px solid",
                    borderColor: "grey.200",
                    bgcolor: "#fff",
                    transition: "box-shadow 0.3s ease, border-color 0.3s ease",
                    "&:hover": {
                      boxShadow: "0 8px 30px rgba(0,0,0,0.08)",
                      borderColor: GREEN,
                    },
                  }}
                >
                  <CardContent
                    sx={{
                      p: { xs: 2.5, md: 3.5 },
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      textAlign: "center",
                    }}
                  >
                    <Avatar
                      sx={{
                        width: 72,
                        height: 72,
                        bgcolor: GREEN,
                        fontSize: "1.35rem",
                        fontWeight: 700,
                        mb: 2,
                      }}
                    >
                      {member.initials}
                    </Avatar>
                    <Typography
                      variant="subtitle1"
                      sx={{
                        fontWeight: 700,
                        color: "#0f172a",
                        lineHeight: 1.3,
                      }}
                    >
                      {member.name}
                    </Typography>
                    <Typography
                      sx={{
                        color: "grey.500",
                        fontSize: "0.875rem",
                        mt: 0.5,
                      }}
                    >
                      {member.title}
                    </Typography>
                  </CardContent>
                </MotionCard>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* CTA Section */}
      <Box
        sx={{
          py: { xs: 5, md: 7 },
          bgcolor: "#f0fdf4",
          borderTop: "1px solid",
          borderColor: "grey.200",
        }}
      >
        <Container maxWidth="md">
          <MotionBox
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            custom={0}
            sx={{ textAlign: "center" }}
          >
            <Typography
              variant="h4"
              sx={{
                fontWeight: 800,
                fontSize: { xs: "1.5rem", md: "2rem" },
                color: "#0f172a",
                mb: 2,
              }}
            >
              Ready to Build Something Great?
            </Typography>
            <Typography
              sx={{
                color: "grey.600",
                fontSize: { xs: "1rem", md: "1.1rem" },
                lineHeight: 1.7,
                mb: 4,
                maxWidth: 520,
                mx: "auto",
              }}
            >
              Whether you need a technology partner for your next product or
              want to join our team, we would love to hear from you.
            </Typography>
            <Box
              sx={{
                display: "flex",
                gap: 2,
                justifyContent: "center",
                flexWrap: "wrap",
              }}
            >
              <Button
                component={Link}
                to="/contact"
                variant="contained"
                size="large"
                endIcon={<ArrowForwardIcon />}
                sx={{
                  bgcolor: GREEN,
                  color: "#fff",
                  fontWeight: 600,
                  textTransform: "none",
                  borderRadius: 2,
                  px: 4,
                  py: 1.5,
                  fontSize: "1rem",
                  "&:hover": {
                    bgcolor: "#15803d",
                  },
                }}
              >
                Get in Touch
              </Button>
              <Button
                component={Link}
                to="/services"
                variant="outlined"
                size="large"
                sx={{
                  borderColor: GREEN,
                  color: GREEN,
                  fontWeight: 600,
                  textTransform: "none",
                  borderRadius: 2,
                  px: 4,
                  py: 1.5,
                  fontSize: "1rem",
                  "&:hover": {
                    borderColor: "#15803d",
                    bgcolor: "#f0fdf4",
                  },
                }}
              >
                Explore Services
              </Button>
            </Box>
          </MotionBox>
        </Container>
      </Box>
    </Box>
  );
}
