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
import Avatar from "@mui/material/Avatar";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import MonitorHeartIcon from "@mui/icons-material/MonitorHeart";
import HubIcon from "@mui/icons-material/Hub";
import ShieldIcon from "@mui/icons-material/Shield";
import AccountTreeIcon from "@mui/icons-material/AccountTree";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import StarIcon from "@mui/icons-material/Star";

const M = motion.create(Box);

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

/* ── Pulse mockup: monitoring dashboard ── */
function PulseMockup() {
  return (
    <Box
      sx={{
        p: 2,
        height: "100%",
        display: "flex",
        flexDirection: "column",
        gap: 1.5,
      }}
    >
      <Box sx={{ display: "flex", gap: 1 }}>
        {[
          { l: "Requests", v: "12.4K", c: "#0d9488" },
          { l: "Latency", v: "42ms", c: "#06b6d4" },
        ].map((m) => (
          <Box
            key={m.l}
            sx={{
              flex: 1,
              bgcolor: "rgba(255,255,255,0.7)",
              borderRadius: 1.5,
              p: 1.25,
              backdropFilter: "blur(4px)",
            }}
          >
            <Typography sx={{ fontSize: "0.55rem", color: "#64748b" }}>
              {m.l}
            </Typography>
            <Typography
              sx={{ fontSize: "0.95rem", fontWeight: 700, color: "#0f172a" }}
            >
              {m.v}
            </Typography>
          </Box>
        ))}
      </Box>
      <Box
        sx={{
          flex: 1,
          bgcolor: "rgba(255,255,255,0.7)",
          borderRadius: 1.5,
          p: 1.5,
          backdropFilter: "blur(4px)",
        }}
      >
        <Typography
          sx={{ fontSize: "0.55rem", fontWeight: 600, color: "#0f172a", mb: 1 }}
        >
          System Health
        </Typography>
        <Box
          sx={{ display: "flex", alignItems: "flex-end", gap: 0.4, height: 60 }}
        >
          {[30, 55, 40, 70, 50, 85, 65, 80, 45, 90, 60, 75].map((h, i) => (
            <Box
              key={i}
              sx={{
                flex: 1,
                height: `${h}%`,
                bgcolor: i >= 9 ? "#0d9488" : "rgba(13,148,136,0.25)",
                borderRadius: 0.5,
              }}
            />
          ))}
        </Box>
      </Box>
    </Box>
  );
}

/* ── Hub mockup: collaboration ── */
function HubMockup() {
  return (
    <Box
      sx={{
        p: 2,
        height: "100%",
        display: "flex",
        flexDirection: "column",
        gap: 1.5,
      }}
    >
      <Box
        sx={{
          bgcolor: "rgba(255,255,255,0.7)",
          borderRadius: 1.5,
          p: 1.5,
          backdropFilter: "blur(4px)",
        }}
      >
        <Typography
          sx={{ fontSize: "0.55rem", fontWeight: 600, color: "#0f172a", mb: 1 }}
        >
          # engineering
        </Typography>
        {[
          "Sprint review at 3pm",
          "PR #482 merged to main",
          "Deploy v2.4.1 complete",
        ].map((msg) => (
          <Box
            key={msg}
            sx={{ display: "flex", gap: 0.75, mb: 0.75, alignItems: "center" }}
          >
            <Box
              sx={{
                width: 16,
                height: 16,
                borderRadius: "50%",
                bgcolor: "#bfdbfe",
                flexShrink: 0,
              }}
            />
            <Typography sx={{ fontSize: "0.5rem", color: "#475569" }}>
              {msg}
            </Typography>
          </Box>
        ))}
      </Box>
      <Box sx={{ display: "flex", gap: 1 }}>
        {["Design.fig", "Roadmap.md", "API Spec"].map((d) => (
          <Box
            key={d}
            sx={{
              flex: 1,
              bgcolor: "rgba(255,255,255,0.7)",
              borderRadius: 1.5,
              p: 1,
              backdropFilter: "blur(4px)",
              textAlign: "center",
            }}
          >
            <Box
              sx={{
                width: 20,
                height: 20,
                borderRadius: 0.75,
                bgcolor: "#dbeafe",
                mx: "auto",
                mb: 0.5,
              }}
            />
            <Typography
              sx={{ fontSize: "0.45rem", color: "#475569", fontWeight: 500 }}
            >
              {d}
            </Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
}

/* ── Shield mockup: security dashboard ── */
function ShieldMockup() {
  return (
    <Box
      sx={{
        p: 2,
        height: "100%",
        display: "flex",
        flexDirection: "column",
        gap: 1.5,
      }}
    >
      <Box sx={{ display: "flex", gap: 1 }}>
        <Box
          sx={{
            flex: 1,
            bgcolor: "rgba(255,255,255,0.7)",
            borderRadius: 1.5,
            p: 1.25,
            backdropFilter: "blur(4px)",
            textAlign: "center",
          }}
        >
          <Typography
            sx={{ fontSize: "0.5rem", color: "#22c55e", fontWeight: 700 }}
          >
            SECURE
          </Typography>
          <Typography
            sx={{ fontSize: "0.85rem", fontWeight: 700, color: "#0f172a" }}
          >
            A+
          </Typography>
        </Box>
        <Box
          sx={{
            flex: 1,
            bgcolor: "rgba(255,255,255,0.7)",
            borderRadius: 1.5,
            p: 1.25,
            backdropFilter: "blur(4px)",
            textAlign: "center",
          }}
        >
          <Typography sx={{ fontSize: "0.5rem", color: "#64748b" }}>
            Threats
          </Typography>
          <Typography
            sx={{ fontSize: "0.85rem", fontWeight: 700, color: "#0f172a" }}
          >
            0
          </Typography>
        </Box>
      </Box>
      <Box
        sx={{
          flex: 1,
          bgcolor: "rgba(255,255,255,0.7)",
          borderRadius: 1.5,
          p: 1.5,
          backdropFilter: "blur(4px)",
        }}
      >
        <Typography
          sx={{ fontSize: "0.55rem", fontWeight: 600, color: "#0f172a", mb: 1 }}
        >
          Compliance
        </Typography>
        {[
          { l: "SOC 2", p: 100 },
          { l: "HIPAA", p: 96 },
          { l: "GDPR", p: 100 },
        ].map((c) => (
          <Box key={c.l} sx={{ mb: 0.75 }}>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                mb: 0.25,
              }}
            >
              <Typography sx={{ fontSize: "0.45rem", color: "#475569" }}>
                {c.l}
              </Typography>
              <Typography
                sx={{ fontSize: "0.45rem", color: "#0d9488", fontWeight: 600 }}
              >
                {c.p}%
              </Typography>
            </Box>
            <Box sx={{ height: 4, bgcolor: "#e2e8f0", borderRadius: 2 }}>
              <Box
                sx={{
                  height: "100%",
                  width: `${c.p}%`,
                  bgcolor: "#9333ea",
                  borderRadius: 2,
                }}
              />
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  );
}

/* ── Flow mockup: workflow builder ── */
function FlowMockup() {
  return (
    <Box
      sx={{
        p: 2,
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 0.75,
        }}
      >
        {[
          { label: "Trigger", color: "#ea580c" },
          { label: "Filter", color: "#0d9488" },
          { label: "Action", color: "#2563eb" },
          { label: "Notify", color: "#9333ea" },
        ].map((node, i) => (
          <Box
            key={node.label}
            sx={{ display: "flex", alignItems: "center", gap: 0.75 }}
          >
            <Box
              sx={{
                bgcolor: "rgba(255,255,255,0.8)",
                borderRadius: 1.5,
                p: 1,
                textAlign: "center",
                minWidth: 50,
                backdropFilter: "blur(4px)",
                border: `1.5px solid ${node.color}30`,
              }}
            >
              <Box
                sx={{
                  width: 14,
                  height: 14,
                  borderRadius: 0.5,
                  bgcolor: `${node.color}20`,
                  mx: "auto",
                  mb: 0.25,
                }}
              />
              <Typography
                sx={{ fontSize: "0.4rem", fontWeight: 600, color: node.color }}
              >
                {node.label}
              </Typography>
            </Box>
            {i < 3 && (
              <Box sx={{ width: 12, height: 1.5, bgcolor: "#cbd5e1" }} />
            )}
          </Box>
        ))}
      </Box>
      <Box
        sx={{
          mt: 1.5,
          bgcolor: "rgba(255,255,255,0.7)",
          borderRadius: 1.5,
          p: 1,
          backdropFilter: "blur(4px)",
          textAlign: "center",
        }}
      >
        <Typography
          sx={{ fontSize: "0.5rem", color: "#22c55e", fontWeight: 600 }}
        >
          Workflow Active
        </Typography>
        <Typography sx={{ fontSize: "0.45rem", color: "#64748b" }}>
          1,284 runs today
        </Typography>
      </Box>
    </Box>
  );
}

const mockups = [
  <PulseMockup />,
  <HubMockup />,
  <ShieldMockup />,
  <FlowMockup />,
];

const products = [
  {
    name: "Indiska Pulse",
    tagline: "Real-time monitoring & analytics",
    description:
      "Gain complete visibility into your infrastructure with AI-powered observability. Detect anomalies before incidents, correlate signals across your stack, and deliver actionable insights.",
    icon: <MonitorHeartIcon sx={{ fontSize: 36 }} />,
    color: "#0d9488",
    bg: "#ccfbf1",
    gradient: "linear-gradient(135deg, #f0fdfa 0%, #ccfbf1 100%)",
    features: [
      "Real-time dashboards",
      "AI anomaly detection",
      "Custom alerts",
      "500+ integrations",
    ],
  },
  {
    name: "Indiska Hub",
    tagline: "Unified collaboration workspace",
    description:
      "Break down silos with one intelligent workspace. Hub combines messaging, docs, projects, and workflows into a seamless experience.",
    icon: <HubIcon sx={{ fontSize: 36 }} />,
    color: "#2563eb",
    bg: "#dbeafe",
    gradient: "linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%)",
    features: [
      "Team messaging",
      "Document collaboration",
      "Project management",
      "Workflow automation",
    ],
  },
  {
    name: "Indiska Shield",
    tagline: "Enterprise cybersecurity suite",
    description:
      "Military-grade security that adapts to evolving threats. Comprehensive detection, automated compliance, zero-trust architecture, and rapid incident response.",
    icon: <ShieldIcon sx={{ fontSize: 36 }} />,
    color: "#9333ea",
    bg: "#f3e8ff",
    gradient: "linear-gradient(135deg, #faf5ff 0%, #f3e8ff 100%)",
    features: [
      "Threat detection",
      "Compliance automation",
      "Zero-trust architecture",
      "Incident response",
    ],
  },
  {
    name: "Indiska Flow",
    tagline: "Workflow automation engine",
    description:
      "Automate complex processes with an intuitive visual builder. Connect 200+ apps, support conditional logic, and monitor every workflow in real time.",
    icon: <AccountTreeIcon sx={{ fontSize: 36 }} />,
    color: "#ea580c",
    bg: "#fff7ed",
    gradient: "linear-gradient(135deg, #fffbeb 0%, #fff7ed 100%)",
    features: [
      "Visual workflow builder",
      "200+ connectors",
      "Conditional logic",
      "Real-time monitoring",
    ],
  },
];

const pricingTiers = [
  {
    name: "Starter",
    price: "₹5,999",
    period: "/mo",
    description: "For small teams getting started.",
    features: [
      "Up to 10 users",
      "Core features",
      "Community support",
      "5 GB storage",
      "Basic analytics",
    ],
    highlighted: false,
  },
  {
    name: "Professional",
    price: "₹19,999",
    period: "/mo",
    description: "For growing companies.",
    features: [
      "Up to 50 users",
      "All features",
      "Priority support",
      "50 GB storage",
      "Advanced analytics",
      "Custom integrations",
      "API access",
    ],
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "For large organizations.",
    features: [
      "Unlimited users",
      "All features",
      "Dedicated manager",
      "Unlimited storage",
      "Custom SLAs",
      "On-premise",
      "SSO & SAML",
      "Audit logging",
    ],
    highlighted: false,
  },
];

export default function ProductsPage() {
  return (
    <Box>
      {/* ── Hero ── */}
      <Box
        sx={{ bgcolor: "#fafafa", pt: { xs: 5, md: 6 }, pb: { xs: 5, md: 7 } }}
      >
        <Container>
          <M
            initial="hidden"
            animate="visible"
            variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
            sx={{ textAlign: "center", maxWidth: 780, mx: "auto" }}
          >
            <M variants={fadeUp}>
              <Chip
                label="SaaS Platform"
                size="small"
                sx={{
                  bgcolor: "#ccfbf1",
                  color: "#0d9488",
                  fontWeight: 600,
                  mb: 2.5,
                  fontSize: "0.8rem",
                }}
              />
            </M>
            <M variants={fadeUp}>
              <Typography
                variant="h2"
                sx={{
                  fontSize: { xs: "2.25rem", md: "3.5rem" },
                  fontWeight: 800,
                  lineHeight: 1.1,
                  mb: 2,
                }}
              >
                Our{" "}
                <Box
                  component="span"
                  sx={{
                    background: "linear-gradient(135deg, #0d9488, #06b6d4)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  Products
                </Box>
              </Typography>
            </M>
            <M variants={fadeUp}>
              <Typography
                sx={{
                  fontSize: { xs: "1rem", md: "1.15rem" },
                  color: "text.secondary",
                  lineHeight: 1.7,
                  maxWidth: 620,
                  mx: "auto",
                  mb: 3.5,
                }}
              >
                A unified SaaS platform built for modern enterprises. Four
                powerful products to monitor, collaborate, secure, and automate.
              </Typography>
            </M>
            <M
              variants={fadeUp}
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
                color="primary"
                size="large"
                endIcon={<ArrowForwardIcon />}
              >
                Get Started
              </Button>
              <Button
                href="#pricing"
                variant="outlined"
                size="large"
                sx={{
                  borderColor: "#d1d5db",
                  color: "text.primary",
                  "&:hover": { borderColor: "#9ca3af", bgcolor: "#f9fafb" },
                }}
              >
                View Pricing
              </Button>
            </M>
          </M>
        </Container>
      </Box>

      {/* ── Product Cards with Mockups ── */}
      <Box sx={{ py: { xs: 5, md: 7 } }}>
        <Container>
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: { xs: 4, md: 5 },
            }}
          >
            {products.map((p, i) => {
              const reversed = i % 2 === 1;
              return (
                <M
                  key={p.name}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-80px" }}
                  variants={fadeUp}
                >
                  <Card sx={{ overflow: "hidden" }}>
                    <Grid
                      container
                      direction={reversed ? "row-reverse" : "row"}
                      sx={{ minHeight: { md: 340 } }}
                    >
                      <Grid size={{ xs: 12, md: 6 }}>
                        <Box
                          sx={{
                            p: { xs: 3, md: 4.5 },
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "center",
                            height: "100%",
                          }}
                        >
                          <Box
                            sx={{
                              display: "flex",
                              alignItems: "center",
                              gap: 2,
                              mb: 2.5,
                            }}
                          >
                            <Avatar
                              sx={{
                                width: 52,
                                height: 52,
                                bgcolor: p.bg,
                                color: p.color,
                              }}
                            >
                              {p.icon}
                            </Avatar>
                            <Box>
                              <Typography
                                variant="h5"
                                sx={{ fontWeight: 700, fontSize: "1.25rem" }}
                              >
                                {p.name}
                              </Typography>
                              <Typography
                                sx={{
                                  color: p.color,
                                  fontSize: "0.8rem",
                                  fontWeight: 600,
                                }}
                              >
                                {p.tagline}
                              </Typography>
                            </Box>
                          </Box>
                          <Typography
                            sx={{
                              color: "text.secondary",
                              fontSize: "0.9rem",
                              lineHeight: 1.8,
                              mb: 2.5,
                            }}
                          >
                            {p.description}
                          </Typography>
                          <Grid container spacing={1.5} sx={{ mb: 2.5 }}>
                            {p.features.map((f) => (
                              <Grid size={{ xs: 12, sm: 6 }} key={f}>
                                <Box
                                  sx={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 1,
                                  }}
                                >
                                  <CheckCircleIcon
                                    sx={{ fontSize: 16, color: p.color }}
                                  />
                                  <Typography
                                    sx={{
                                      fontSize: "0.85rem",
                                      fontWeight: 500,
                                    }}
                                  >
                                    {f}
                                  </Typography>
                                </Box>
                              </Grid>
                            ))}
                          </Grid>
                          <Box>
                            <Button
                              component={Link}
                              to="/contact"
                              size="small"
                              sx={{
                                color: p.color,
                                fontWeight: 600,
                                px: 0,
                                "&:hover": { bgcolor: "transparent" },
                              }}
                              endIcon={
                                <ArrowForwardIcon
                                  sx={{ fontSize: "14px !important" }}
                                />
                              }
                            >
                              Learn more
                            </Button>
                          </Box>
                        </Box>
                      </Grid>

                      {/* Mockup side */}
                      <Grid size={{ xs: 12, md: 6 }}>
                        <Box
                          sx={{
                            height: { xs: 220, md: "100%" },
                            background: p.gradient,
                            position: "relative",
                            overflow: "hidden",
                          }}
                        >
                          {mockups[i]}
                        </Box>
                      </Grid>
                    </Grid>
                  </Card>
                </M>
              );
            })}
          </Box>
        </Container>
      </Box>

      {/* ── Pricing ── */}
      <Box id="pricing" sx={{ bgcolor: "#fafafa", py: { xs: 5, md: 7 } }}>
        <Container>
          <M
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={fadeUp}
            sx={{ textAlign: "center", mb: 5 }}
          >
            <Chip
              label="Pricing"
              size="small"
              sx={{ bgcolor: "#fff", fontWeight: 600, mb: 1.5 }}
            />
            <Typography
              variant="h3"
              sx={{
                fontSize: { xs: "1.75rem", md: "2.5rem" },
                fontWeight: 800,
                mb: 1.5,
              }}
            >
              Simple, transparent{" "}
              <Box
                component="span"
                sx={{
                  background: "linear-gradient(135deg, #0d9488, #06b6d4)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                pricing
              </Box>
            </Typography>
            <Typography
              sx={{
                color: "text.secondary",
                fontSize: "1.05rem",
                maxWidth: 560,
                mx: "auto",
              }}
            >
              Choose the plan that fits your team. All plans include access to
              the full Indiska product suite.
            </Typography>
          </M>

          <Grid container spacing={3} sx={{ justifyContent: "center" }}>
            {pricingTiers.map((tier, i) => (
              <Grid size={{ xs: 12, sm: 6, md: 4 }} key={tier.name}>
                <M
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUp}
                  transition={{ delay: i * 0.1 }}
                >
                  <Card
                    sx={{
                      height: "100%",
                      border: tier.highlighted
                        ? "2px solid #0d9488"
                        : undefined,
                      borderColor: tier.highlighted ? "#0d9488" : undefined,
                    }}
                  >
                    <CardContent
                      sx={{ p: { xs: 3, md: 3.5 }, textAlign: "center" }}
                    >
                      {tier.highlighted && (
                        <Chip
                          label="Recommended"
                          icon={<StarIcon sx={{ fontSize: 14 }} />}
                          size="small"
                          sx={{
                            bgcolor: "#0d9488",
                            color: "#fff",
                            fontWeight: 600,
                            fontSize: "0.75rem",
                            mb: 1.5,
                            "& .MuiChip-icon": { color: "#fff" },
                          }}
                        />
                      )}
                      <Typography
                        variant="h6"
                        sx={{ fontWeight: 700, fontSize: "1.05rem", mb: 1 }}
                      >
                        {tier.name}
                      </Typography>
                      <Box sx={{ mb: 1.5 }}>
                        <Typography
                          component="span"
                          sx={{
                            fontSize: { xs: "2.25rem", md: "2.75rem" },
                            fontWeight: 800,
                            lineHeight: 1,
                            color: tier.highlighted
                              ? "#0d9488"
                              : "text.primary",
                          }}
                        >
                          {tier.price}
                        </Typography>
                        {tier.period && (
                          <Typography
                            component="span"
                            sx={{
                              fontSize: "1rem",
                              color: "text.secondary",
                              fontWeight: 500,
                            }}
                          >
                            {tier.period}
                          </Typography>
                        )}
                      </Box>
                      <Typography
                        sx={{
                          color: "text.secondary",
                          fontSize: "0.875rem",
                          lineHeight: 1.6,
                          mb: 2.5,
                        }}
                      >
                        {tier.description}
                      </Typography>
                      <Box
                        sx={{
                          textAlign: "left",
                          mb: 3,
                          display: "flex",
                          flexDirection: "column",
                          gap: 1.25,
                        }}
                      >
                        {tier.features.map((f) => (
                          <Box
                            key={f}
                            sx={{
                              display: "flex",
                              alignItems: "center",
                              gap: 1.5,
                            }}
                          >
                            <CheckCircleIcon
                              sx={{
                                fontSize: 16,
                                color: tier.highlighted
                                  ? "#0d9488"
                                  : "text.secondary",
                              }}
                            />
                            <Typography sx={{ fontSize: "0.85rem" }}>
                              {f}
                            </Typography>
                          </Box>
                        ))}
                      </Box>
                      <Button
                        component={Link}
                        to="/contact"
                        variant={tier.highlighted ? "contained" : "outlined"}
                        fullWidth
                        size="large"
                        sx={
                          tier.highlighted
                            ? {
                                bgcolor: "#0d9488",
                                "&:hover": { bgcolor: "#0f766e" },
                              }
                            : {
                                borderColor: "#d1d5db",
                                color: "text.primary",
                                "&:hover": {
                                  borderColor: "#9ca3af",
                                  bgcolor: "#f9fafb",
                                },
                              }
                        }
                      >
                        {tier.price === "Custom"
                          ? "Contact Sales"
                          : "Get Started"}
                      </Button>
                    </CardContent>
                  </Card>
                </M>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* ── CTA ── */}
      <Box sx={{ py: { xs: 5, md: 7 } }}>
        <Container>
          <M
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <Card
              sx={{
                bgcolor: "#111827",
                border: "none",
                borderRadius: 4,
                p: { xs: 4, md: 5 },
                textAlign: "center",
              }}
            >
              <Typography
                variant="h3"
                sx={{
                  color: "#fff",
                  fontSize: { xs: "1.75rem", md: "2.25rem" },
                  fontWeight: 800,
                  mb: 1.5,
                }}
              >
                Ready to transform your workflow?
              </Typography>
              <Typography
                sx={{
                  color: "#9ca3af",
                  fontSize: "1.05rem",
                  maxWidth: 520,
                  mx: "auto",
                  mb: 3.5,
                  lineHeight: 1.7,
                }}
              >
                Start your 14-day free trial today. No credit card required.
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
                  color="secondary"
                  size="large"
                  endIcon={<ArrowForwardIcon />}
                >
                  Start Free Trial
                </Button>
                <Button
                  component={Link}
                  to="/services"
                  variant="outlined"
                  size="large"
                  sx={{
                    borderColor: "rgba(255,255,255,0.2)",
                    color: "#fff",
                    "&:hover": {
                      borderColor: "rgba(255,255,255,0.4)",
                      bgcolor: "rgba(255,255,255,0.05)",
                    },
                  }}
                >
                  Explore Services
                </Button>
              </Box>
            </Card>
          </M>
        </Container>
      </Box>
    </Box>
  );
}
