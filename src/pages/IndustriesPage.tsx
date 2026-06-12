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
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import PrecisionManufacturingIcon from "@mui/icons-material/PrecisionManufacturing";
import SchoolIcon from "@mui/icons-material/School";
import BoltIcon from "@mui/icons-material/Bolt";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

const MotionBox = motion.create(Box);
const MotionCard = motion.create(Card);

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

interface IndustryData {
  icon: React.ReactElement;
  title: string;
  description: string;
  color: string;
  bgColor: string;
  capabilities: string[];
}

const industries: IndustryData[] = [
  {
    icon: <LocalHospitalIcon sx={{ fontSize: 36 }} />,
    title: "Healthcare & Life Sciences",
    description:
      "Transforming patient care with secure, compliant digital health solutions that streamline operations and improve outcomes.",
    color: "#dc2626",
    bgColor: "#fef2f2",
    capabilities: [
      "EHR Systems",
      "Telemedicine",
      "Clinical Trials",
      "HIPAA Compliance",
    ],
  },
  {
    icon: <AccountBalanceIcon sx={{ fontSize: 36 }} />,
    title: "Financial Services",
    description:
      "Building resilient fintech platforms that drive innovation while meeting stringent regulatory and security requirements.",
    color: "#2563eb",
    bgColor: "#dbeafe",
    capabilities: [
      "Core Banking",
      "Payment Processing",
      "Risk Analytics",
      "Regulatory Compliance",
    ],
  },
  {
    icon: <ShoppingCartIcon sx={{ fontSize: 36 }} />,
    title: "Retail & E-Commerce",
    description:
      "Creating seamless shopping experiences that unify online and offline channels to maximize customer engagement.",
    color: "#9333ea",
    bgColor: "#f3e8ff",
    capabilities: [
      "Inventory Management",
      "Customer Analytics",
      "Omnichannel",
      "Personalization",
    ],
  },
  {
    icon: <PrecisionManufacturingIcon sx={{ fontSize: 36 }} />,
    title: "Manufacturing",
    description:
      "Powering smart factories with connected systems that optimize production, reduce downtime, and ensure quality.",
    color: "#ea580c",
    bgColor: "#fff7ed",
    capabilities: [
      "IoT Platforms",
      "Supply Chain",
      "Predictive Maintenance",
      "Quality Control",
    ],
  },
  {
    icon: <SchoolIcon sx={{ fontSize: 36 }} />,
    title: "Education & EdTech",
    description:
      "Enabling next-generation learning through intelligent platforms that personalize education at scale.",
    color: "#0d9488",
    bgColor: "#ccfbf1",
    capabilities: [
      "LMS Platforms",
      "Virtual Classrooms",
      "Student Analytics",
      "Content Management",
    ],
  },
  {
    icon: <BoltIcon sx={{ fontSize: 36 }} />,
    title: "Energy & Utilities",
    description:
      "Modernizing energy infrastructure with data-driven solutions for smarter grids and sustainable operations.",
    color: "#d97706",
    bgColor: "#fffbeb",
    capabilities: [
      "Smart Grid",
      "Renewable Energy",
      "Asset Management",
      "Regulatory Reporting",
    ],
  },
];

const IndustriesPage = () => {
  return (
    <Box sx={{ bgcolor: "#ffffff", minHeight: "100vh" }}>
      {/* Hero Section */}
      <Box
        sx={{
          bgcolor: "#f8fafc",
          pt: { xs: 5, md: 6 },
          pb: { xs: 5, md: 7 },
          borderBottom: "1px solid",
          borderColor: "#e2e8f0",
        }}
      >
        <Container maxWidth="lg">
          <MotionBox
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            sx={{ textAlign: "center", maxWidth: 720, mx: "auto" }}
          >
            <MotionBox variants={fadeUp}>
              <Chip
                label="Domain Expertise"
                sx={{
                  mb: 3,
                  bgcolor: "#ccfbf1",
                  color: "#0d9488",
                  fontWeight: 600,
                  fontSize: "0.85rem",
                  px: 1,
                }}
              />
            </MotionBox>
            <MotionBox variants={fadeUp}>
              <Typography
                variant="h2"
                sx={{
                  fontWeight: 800,
                  fontSize: { xs: "2.25rem", md: "3.25rem" },
                  color: "#0f172a",
                  lineHeight: 1.15,
                  mb: 3,
                }}
              >
                Industries We Serve
              </Typography>
            </MotionBox>
            <MotionBox variants={fadeUp}>
              <Typography
                variant="h6"
                sx={{
                  color: "#64748b",
                  fontWeight: 400,
                  fontSize: { xs: "1.05rem", md: "1.2rem" },
                  lineHeight: 1.7,
                  maxWidth: 640,
                  mx: "auto",
                }}
              >
                With deep domain expertise across diverse verticals, we deliver
                tailored technology solutions that address the unique challenges
                and opportunities of each industry.
              </Typography>
            </MotionBox>
          </MotionBox>
        </Container>
      </Box>

      {/* Industries Grid */}
      <Container maxWidth="lg" sx={{ py: { xs: 5, md: 7 } }}>
        <MotionBox
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={staggerContainer}
        >
          <Grid container spacing={4}>
            {industries.map((industry) => (
              <Grid size={{ xs: 12, md: 4 }} key={industry.title}>
                <MotionCard
                  variants={fadeUp}
                  sx={{
                    height: "100%",
                    borderRadius: 3,
                    border: "1px solid",
                    borderColor: "#e2e8f0",
                    boxShadow: "none",
                    transition: "all 0.3s ease",
                    "&:hover": {
                      borderColor: industry.color,
                      boxShadow: `0 8px 30px -8px ${industry.color}25`,
                      transform: "translateY(-4px)",
                    },
                  }}
                >
                  <CardContent
                    sx={{
                      p: { xs: 3, md: 4 },
                      display: "flex",
                      flexDirection: "column",
                      height: "100%",
                    }}
                  >
                    {/* Icon */}
                    <Box
                      sx={{
                        width: 64,
                        height: 64,
                        borderRadius: 2.5,
                        bgcolor: industry.bgColor,
                        color: industry.color,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        mb: 3,
                      }}
                    >
                      {industry.icon}
                    </Box>

                    {/* Title */}
                    <Typography
                      variant="h6"
                      sx={{
                        fontWeight: 700,
                        fontSize: "1.15rem",
                        color: "#0f172a",
                        mb: 1.5,
                      }}
                    >
                      {industry.title}
                    </Typography>

                    {/* Description */}
                    <Typography
                      sx={{
                        color: "#64748b",
                        fontSize: "0.925rem",
                        lineHeight: 1.7,
                        mb: 3,
                        flexGrow: 1,
                      }}
                    >
                      {industry.description}
                    </Typography>

                    {/* Capability Chips */}
                    <Box
                      sx={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: 1,
                      }}
                    >
                      {industry.capabilities.map((capability) => (
                        <Chip
                          key={capability}
                          label={capability}
                          size="small"
                          sx={{
                            bgcolor: industry.bgColor,
                            color: industry.color,
                            fontWeight: 500,
                            fontSize: "0.75rem",
                            borderRadius: 1.5,
                          }}
                        />
                      ))}
                    </Box>
                  </CardContent>
                </MotionCard>
              </Grid>
            ))}
          </Grid>
        </MotionBox>
      </Container>

      {/* CTA Section */}
      <Box sx={{ bgcolor: "#f8fafc", borderTop: "1px solid", borderColor: "#e2e8f0" }}>
        <Container maxWidth="lg" sx={{ py: { xs: 5, md: 7 } }}>
          <MotionBox
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={staggerContainer}
            sx={{ textAlign: "center", maxWidth: 640, mx: "auto" }}
          >
            <MotionBox variants={fadeUp}>
              <Typography
                variant="h3"
                sx={{
                  fontWeight: 800,
                  fontSize: { xs: "1.75rem", md: "2.25rem" },
                  color: "#0f172a",
                  mb: 2,
                }}
              >
                Don't See Your Industry?
              </Typography>
            </MotionBox>
            <MotionBox variants={fadeUp}>
              <Typography
                sx={{
                  color: "#64748b",
                  fontSize: { xs: "1rem", md: "1.1rem" },
                  lineHeight: 1.7,
                  mb: 4,
                }}
              >
                Our expertise extends beyond these verticals. Let's discuss how
                we can bring technology-driven transformation to your specific
                domain and business challenges.
              </Typography>
            </MotionBox>
            <MotionBox variants={fadeUp}>
              <Button
                component={Link}
                to="/contact"
                variant="contained"
                size="large"
                endIcon={<ArrowForwardIcon />}
                sx={{
                  bgcolor: "#0d9488",
                  color: "#ffffff",
                  fontWeight: 600,
                  fontSize: "1rem",
                  px: 5,
                  py: 1.5,
                  borderRadius: 2,
                  textTransform: "none",
                  boxShadow: "0 4px 14px -4px rgba(22,163,74,0.45)",
                  "&:hover": {
                    bgcolor: "#15803d",
                    boxShadow: "0 6px 20px -4px rgba(22,163,74,0.55)",
                  },
                }}
              >
                Get in Touch
              </Button>
            </MotionBox>
          </MotionBox>
        </Container>
      </Box>
    </Box>
  );
};

export default IndustriesPage;
