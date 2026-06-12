import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Grid from "@mui/material/Grid";
import Chip from "@mui/material/Chip";
import GroupsIcon from "@mui/icons-material/Groups";
import CodeIcon from "@mui/icons-material/Code";
import CloudIcon from "@mui/icons-material/Cloud";
import PsychologyIcon from "@mui/icons-material/Psychology";
import TransformIcon from "@mui/icons-material/Transform";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import SearchIcon from "@mui/icons-material/Search";
import MapIcon from "@mui/icons-material/Map";
import RocketLaunchIcon from "@mui/icons-material/RocketLaunch";
import SupportAgentIcon from "@mui/icons-material/SupportAgent";

const M = motion.create(Box);

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const services = [
  {
    icon: <GroupsIcon sx={{ fontSize: 36 }} />,
    color: "#0d9488",
    bg: "#ccfbf1",
    title: "IT Consulting",
    description:
      "Strategic advisory services that align technology with your business objectives, ensuring every investment drives measurable results.",
    features: [
      "Strategic Advisory",
      "Technology Assessment",
      "Roadmap Planning",
      "Governance Frameworks",
    ],
  },
  {
    icon: <CodeIcon sx={{ fontSize: 36 }} />,
    color: "#2563eb",
    bg: "#dbeafe",
    title: "Product Development",
    description:
      "Full-cycle delivery from initial discovery through design, engineering, testing, deployment, and ongoing maintenance.",
    features: [
      "Discovery & Design",
      "Engineering",
      "Testing & QA",
      "Deployment & Maintenance",
    ],
  },
  {
    icon: <CloudIcon sx={{ fontSize: 36 }} />,
    color: "#0891b2",
    bg: "#cffafe",
    title: "Cloud & DevOps",
    description:
      "Accelerate your cloud journey with expert migration, container orchestration, and automated infrastructure management.",
    features: [
      "AWS / Azure / GCP",
      "Kubernetes",
      "CI/CD Pipelines",
      "Infrastructure as Code",
    ],
  },
  {
    icon: <PsychologyIcon sx={{ fontSize: 36 }} />,
    color: "#9333ea",
    bg: "#f3e8ff",
    title: "AI & Machine Learning",
    description:
      "Harness the power of intelligent systems with custom models, natural language processing, and production-grade MLOps.",
    features: [
      "Custom ML Models",
      "NLP & Computer Vision",
      "Predictive Analytics",
      "MLOps",
    ],
  },
  {
    icon: <TransformIcon sx={{ fontSize: 36 }} />,
    color: "#ea580c",
    bg: "#fff7ed",
    title: "Digital Transformation",
    description:
      "End-to-end modernization of legacy systems and processes, empowering your organization to thrive in the digital era.",
    features: [
      "Legacy Modernization",
      "Process Automation",
      "Change Management",
      "Digital Strategy",
    ],
  },
];

const processSteps = [
  {
    icon: <SearchIcon sx={{ fontSize: 32 }} />,
    step: "01",
    title: "Discovery",
    description: "Understanding your business needs and goals",
  },
  {
    icon: <MapIcon sx={{ fontSize: 32 }} />,
    step: "02",
    title: "Strategy",
    description: "Creating a comprehensive roadmap",
  },
  {
    icon: <RocketLaunchIcon sx={{ fontSize: 32 }} />,
    step: "03",
    title: "Execution",
    description: "Agile delivery with continuous feedback",
  },
  {
    icon: <SupportAgentIcon sx={{ fontSize: 32 }} />,
    step: "04",
    title: "Support",
    description: "Ongoing maintenance and optimization",
  },
];

export default function ServicesPage() {
  return (
    <Box>
      {/* ── Hero ── */}
      <Box
        sx={{
          bgcolor: "#fafafa",
          pt: { xs: 5, md: 6 },
          pb: { xs: 5, md: 7 },
        }}
      >
        <Container maxWidth="md">
          <M
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            sx={{ textAlign: "center" }}
          >
            <Typography
              variant="h2"
              sx={{
                fontWeight: 800,
                fontSize: { xs: "2rem", md: "3rem" },
                mb: 2,
                color: "#111",
              }}
            >
              Our Services
            </Typography>
            <Typography
              sx={{
                fontSize: { xs: "1.05rem", md: "1.2rem" },
                color: "#555",
                maxWidth: 640,
                mx: "auto",
                lineHeight: 1.7,
              }}
            >
              From strategic consulting to cutting-edge AI solutions, we deliver
              end-to-end technology services that accelerate growth and drive
              innovation for enterprises worldwide.
            </Typography>
          </M>
        </Container>
      </Box>

      {/* ── Services Grid ── */}
      <Box sx={{ py: { xs: 5, md: 7 } }}>
        <Container>
          <Grid container spacing={4}>
            {services.map((svc, i) => (
              <Grid key={svc.title} size={{ xs: 12, md: i < 3 ? 4 : 6 }}>
                <M
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  sx={{ height: "100%" }}
                >
                  <Card
                    elevation={0}
                    sx={{
                      height: "100%",
                      border: "1px solid #e5e7eb",
                      borderRadius: 3,
                      transition: "all 0.3s ease",
                      "&:hover": {
                        borderColor: svc.color,
                        boxShadow: `0 8px 30px ${svc.color}18`,
                        transform: "translateY(-4px)",
                      },
                    }}
                  >
                    <CardContent sx={{ p: { xs: 3, md: 4 } }}>
                      {/* Icon */}
                      <Box
                        sx={{
                          width: 64,
                          height: 64,
                          borderRadius: 2,
                          bgcolor: svc.bg,
                          color: svc.color,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          mb: 3,
                        }}
                      >
                        {svc.icon}
                      </Box>

                      {/* Title */}
                      <Typography
                        variant="h5"
                        sx={{
                          fontWeight: 700,
                          fontSize: "1.25rem",
                          mb: 1.5,
                          color: "#111",
                        }}
                      >
                        {svc.title}
                      </Typography>

                      {/* Description */}
                      <Typography
                        sx={{
                          color: "#555",
                          fontSize: "0.95rem",
                          lineHeight: 1.7,
                          mb: 3,
                        }}
                      >
                        {svc.description}
                      </Typography>

                      {/* Feature Chips */}
                      <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                        {svc.features.map((feature) => (
                          <Chip
                            key={feature}
                            label={feature}
                            size="small"
                            sx={{
                              bgcolor: svc.bg,
                              color: svc.color,
                              fontWeight: 600,
                              fontSize: "0.75rem",
                              borderRadius: 1.5,
                            }}
                          />
                        ))}
                      </Box>
                    </CardContent>
                  </Card>
                </M>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* ── How We Work ── */}
      <Box sx={{ bgcolor: "#fafafa", py: { xs: 5, md: 7 } }}>
        <Container>
          <M
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            sx={{ textAlign: "center", mb: { xs: 6, md: 8 } }}
          >
            <Typography
              variant="h3"
              sx={{
                fontWeight: 800,
                fontSize: { xs: "1.75rem", md: "2.25rem" },
                mb: 2,
                color: "#111",
              }}
            >
              How We Work
            </Typography>
            <Typography
              sx={{
                color: "#555",
                fontSize: { xs: "1rem", md: "1.1rem" },
                maxWidth: 560,
                mx: "auto",
                lineHeight: 1.7,
              }}
            >
              A proven four-step methodology that ensures every engagement
              delivers lasting value.
            </Typography>
          </M>

          <Grid container spacing={4}>
            {processSteps.map((step, i) => (
              <Grid key={step.title} size={{ xs: 12, sm: 6, md: 3 }}>
                <M
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ delay: i * 0.1 }}
                  sx={{ textAlign: "center" }}
                >
                  {/* Step Number */}
                  <Typography
                    sx={{
                      fontWeight: 800,
                      fontSize: "0.85rem",
                      color: "#0d9488",
                      letterSpacing: 1,
                      mb: 2,
                    }}
                  >
                    {step.step}
                  </Typography>

                  {/* Icon Circle */}
                  <Box
                    sx={{
                      width: 72,
                      height: 72,
                      borderRadius: "50%",
                      bgcolor: "#ccfbf1",
                      color: "#0d9488",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      mx: "auto",
                      mb: 3,
                    }}
                  >
                    {step.icon}
                  </Box>

                  {/* Title */}
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 700,
                      fontSize: "1.1rem",
                      mb: 1,
                      color: "#111",
                    }}
                  >
                    {step.title}
                  </Typography>

                  {/* Description */}
                  <Typography
                    sx={{
                      color: "#555",
                      fontSize: "0.9rem",
                      lineHeight: 1.6,
                    }}
                  >
                    {step.description}
                  </Typography>
                </M>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* ── CTA ── */}
      <Box sx={{ py: { xs: 5, md: 7 } }}>
        <Container maxWidth="md">
          <M
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            sx={{
              textAlign: "center",
              bgcolor: "#f0fdf4",
              borderRadius: 4,
              py: { xs: 4, md: 5 },
              px: { xs: 3, md: 6 },
              border: "1px solid #bbf7d0",
            }}
          >
            <Typography
              variant="h4"
              sx={{
                fontWeight: 800,
                fontSize: { xs: "1.5rem", md: "2rem" },
                mb: 2,
                color: "#111",
              }}
            >
              Ready to Transform Your Business?
            </Typography>
            <Typography
              sx={{
                color: "#555",
                fontSize: { xs: "1rem", md: "1.1rem" },
                maxWidth: 520,
                mx: "auto",
                lineHeight: 1.7,
                mb: 4,
              }}
            >
              Let's discuss how our services can help you achieve your goals.
              Get in touch with our team today.
            </Typography>
            <Button
              component={Link}
              to="/contact"
              variant="contained"
              size="large"
              endIcon={<ArrowForwardIcon />}
              sx={{
                bgcolor: "#0d9488",
                textTransform: "none",
                fontWeight: 700,
                fontSize: "1rem",
                px: 5,
                py: 1.5,
                borderRadius: 2,
                "&:hover": { bgcolor: "#15803d" },
              }}
            >
              Get in Touch
            </Button>
          </M>
        </Container>
      </Box>
    </Box>
  );
}
