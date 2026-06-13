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
import GroupsIcon from "@mui/icons-material/Groups";
import CodeIcon from "@mui/icons-material/Code";
import CloudIcon from "@mui/icons-material/Cloud";
import PsychologyIcon from "@mui/icons-material/Psychology";
import TransformIcon from "@mui/icons-material/Transform";
import FormatQuoteIcon from "@mui/icons-material/FormatQuote";
import StarIcon from "@mui/icons-material/Star";

const M = motion.create(Box);

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};


const products = [
  { icon: <MonitorHeartIcon sx={{ fontSize: 28 }} />, color: "#0d9488", bg: "#ccfbf1", name: "Indiska Pulse", tag: "Analytics", desc: "Real-time monitoring, alerting, and observability for your entire infrastructure with AI-powered anomaly detection." },
  { icon: <HubIcon sx={{ fontSize: 28 }} />, color: "#2563eb", bg: "#dbeafe", name: "Indiska Hub", tag: "Collaboration", desc: "Unified workspace that brings teams, documents, projects, and communication into a single intelligent platform." },
  { icon: <ShieldIcon sx={{ fontSize: 28 }} />, color: "#9333ea", bg: "#f3e8ff", name: "Indiska Shield", tag: "Security", desc: "Enterprise-grade cybersecurity suite with threat detection, compliance automation, and zero-trust architecture." },
  { icon: <AccountTreeIcon sx={{ fontSize: 28 }} />, color: "#ea580c", bg: "#fff7ed", name: "Indiska Flow", tag: "Automation", desc: "Visual workflow engine that automates complex business processes with drag-and-drop simplicity and powerful integrations." },
];

const services = [
  { icon: <GroupsIcon />, title: "IT Consulting", desc: "Strategic technology advisory to align IT with business goals." },
  { icon: <CodeIcon />, title: "Product Development", desc: "Full-cycle software delivery from concept to scale." },
  { icon: <CloudIcon />, title: "Cloud & DevOps", desc: "Cloud migration, Kubernetes, CI/CD, and infrastructure as code." },
  { icon: <PsychologyIcon />, title: "AI & Machine Learning", desc: "Custom ML models, NLP, computer vision, and intelligent automation." },
  { icon: <TransformIcon />, title: "Digital Transformation", desc: "End-to-end modernization of legacy systems and processes." },
];

const testimonials = [
  { quote: "Indiska Pulse transformed our monitoring. We reduced incident response time by 73% within the first quarter.", name: "David Chen", title: "VP Engineering", company: "TechVenture" },
  { quote: "The team at Indiska didn't just build our platform — they became a strategic partner. Their consulting expertise is unmatched.", name: "Sarah Mitchell", title: "CTO", company: "GlobalBank" },
  { quote: "Indiska Shield gave us enterprise-grade security without the enterprise-grade complexity. Compliance became effortless.", name: "Priya Nair", title: "CISO", company: "MediCare+" },
];

const clients = [
  { name: "Acme Corp", industry: "SaaS", initials: "AC", color: "#6366f1" },
  { name: "TechVenture", industry: "Fintech", initials: "TV", color: "#0d9488" },
  { name: "GlobalBank", industry: "Banking", initials: "GB", color: "#2563eb" },
  { name: "MediCare+", industry: "Healthcare", initials: "M+", color: "#dc2626" },
  { name: "EduSoft", industry: "EdTech", initials: "ES", color: "#9333ea" },
  { name: "RetailMax", industry: "E-Commerce", initials: "RM", color: "#ea580c" },
];


export default function HomePage() {
  return (
    <Box>
      {/* ── Hero ── */}
      <Box
        sx={{
          position: "relative",
          overflow: "hidden",
          bgcolor: "#0f172a",
          pt: { xs: 8, md: 14 },
          pb: { xs: 9, md: 16 },
          minHeight: { md: "92vh" },
          display: "flex",
          alignItems: "center",
        }}
      >
        {/* Background image overlay */}
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1920&q=80')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            opacity: 0.2,
          }}
        />
        {/* Gradient overlay */}
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(160deg, rgba(15,23,42,0.95) 0%, rgba(13,148,136,0.4) 50%, rgba(15,23,42,0.95) 100%)",
          }}
        />
        {/* Grid pattern */}
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        {/* Glow orbs */}
        <Box
          sx={{
            position: "absolute",
            top: "10%",
            left: "15%",
            width: 400,
            height: 400,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(13,148,136,0.15) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />
        <Box
          sx={{
            position: "absolute",
            bottom: "10%",
            right: "10%",
            width: 350,
            height: 350,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(6,182,212,0.12) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />
        <Container sx={{ position: "relative", zIndex: 1 }}>
          <M
            initial="hidden"
            animate="visible"
            variants={{ visible: { transition: { staggerChildren: 0.18 } } }}
            sx={{ textAlign: "center", maxWidth: 900, mx: "auto" }}
          >
            <M variants={fadeUp}>
              <Chip
                label="Engineering the Future"
                sx={{
                  mb: 3,
                  bgcolor: "rgba(13,148,136,0.2)",
                  color: "#5eead4",
                  fontWeight: 600,
                  fontSize: "0.85rem",
                  border: "1px solid rgba(13,148,136,0.35)",
                  letterSpacing: "0.04em",
                }}
              />
            </M>
            <M variants={fadeUp}>
              <Typography
                variant="h1"
                sx={{
                  fontFamily: '"Space Grotesk", sans-serif',
                  fontSize: { xs: "2.75rem", sm: "3.75rem", md: "5rem" },
                  fontWeight: 700,
                  lineHeight: { xs: 1.1, md: 1.05 },
                  mb: 3.5,
                  letterSpacing: "-0.03em",
                  color: "#fff",
                }}
              >
                Build. Scale. Innovate.
              </Typography>
            </M>
            <M variants={fadeUp}>
              <Typography
                sx={{
                  fontFamily: '"DM Sans", sans-serif',
                  fontSize: { xs: "1.1rem", md: "1.35rem" },
                  color: "rgba(255,255,255,0.6)",
                  lineHeight: 1.75,
                  maxWidth: 660,
                  mx: "auto",
                  mb: 5,
                  fontWeight: 400,
                }}
              >
                Indiska Technologies delivers world-class SaaS products and engineering services that help enterprises innovate faster and operate smarter.
              </Typography>
            </M>
            <M variants={fadeUp} sx={{ display: "flex", gap: 2, justifyContent: "center", flexWrap: "wrap" }}>
              <Button
                component={Link}
                to="/products"
                variant="contained"
                size="large"
                sx={{
                  bgcolor: "#0d9488",
                  px: 5,
                  py: 1.75,
                  fontSize: "1.05rem",
                  fontWeight: 700,
                  borderRadius: 2.5,
                  boxShadow: "0 4px 24px rgba(13,148,136,0.4)",
                  "&:hover": { bgcolor: "#0f766e", boxShadow: "0 6px 32px rgba(13,148,136,0.5)" },
                }}
                endIcon={<ArrowForwardIcon />}
              >
                Explore Products
              </Button>
              <Button
                component={Link}
                to="/services"
                variant="outlined"
                size="large"
                sx={{
                  px: 5,
                  py: 1.75,
                  fontSize: "1.05rem",
                  fontWeight: 700,
                  borderRadius: 2.5,
                  borderColor: "rgba(255,255,255,0.2)",
                  color: "#fff",
                  "&:hover": { borderColor: "rgba(255,255,255,0.4)", bgcolor: "rgba(255,255,255,0.05)" },
                }}
              >
                Our Services
              </Button>
            </M>
          </M>
        </Container>
      </Box>

      {/* ── Trusted By ── */}
      <Box sx={{ py: { xs: 4, md: 5 }, borderBottom: "1px solid", borderColor: "divider" }}>
        <Container>
          <Typography sx={{ textAlign: "center", fontSize: "0.75rem", color: "text.secondary", fontWeight: 500, textTransform: "uppercase", letterSpacing: 1.5, mb: 3 }}>
            Trusted by industry leaders
          </Typography>
          <Grid container spacing={2} sx={{ justifyContent: "center" }}>
            {clients.map((c, i) => (
              <Grid key={c.name} size={{ xs: 6, sm: 4, md: 2 }}>
                <M initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} transition={{ delay: i * 0.06 }}>
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 1.5,
                      py: 1.5,
                      px: 2,
                      borderRadius: 2.5,
                      border: "1px solid",
                      borderColor: "divider",
                      bgcolor: "#fff",
                      transition: "all 0.25s ease",
                      "&:hover": {
                        borderColor: c.color,
                        boxShadow: `0 4px 16px ${c.color}12`,
                      },
                    }}
                  >
                    <Avatar
                      sx={{
                        width: 32,
                        height: 32,
                        bgcolor: `${c.color}15`,
                        color: c.color,
                        fontSize: "0.65rem",
                        fontWeight: 700,
                      }}
                    >
                      {c.initials}
                    </Avatar>
                    <Box sx={{ minWidth: 0 }}>
                      <Typography sx={{ fontWeight: 600, fontSize: "0.8rem", color: "text.primary", lineHeight: 1.3, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                        {c.name}
                      </Typography>
                      <Typography sx={{ fontSize: "0.65rem", color: "text.secondary", lineHeight: 1.2 }}>
                        {c.industry}
                      </Typography>
                    </Box>
                  </Box>
                </M>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* ── Products ── */}
      <Box sx={{ py: { xs: 5, md: 7 } }}>
        <Container>
          <M initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} variants={fadeUp} sx={{ textAlign: "center", mb: 5 }}>
            <Chip label="Products" size="small" sx={{ bgcolor: "#f3f4f6", fontWeight: 600, mb: 1.5 }} />
            <Typography variant="h3" sx={{ fontSize: { xs: "1.75rem", md: "2.5rem" }, mb: 1.5 }}>
              Powerful SaaS tools for modern teams
            </Typography>
            <Typography sx={{ color: "text.secondary", fontSize: "1.05rem", maxWidth: 560, mx: "auto" }}>
              Four products, one mission: help your business operate smarter, faster, and more securely.
            </Typography>
          </M>

          <Grid container spacing={3}>
            {products.map((p, i) => (
              <Grid size={{ xs: 12, sm: 6 }} key={p.name}>
                <M initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} transition={{ delay: i * 0.1 }}>
                  <Card sx={{ height: "100%" }}>
                    <CardContent sx={{ p: 3 }}>
                      <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 2 }}>
                        <Box sx={{ width: 48, height: 48, borderRadius: 2, bgcolor: p.bg, display: "flex", alignItems: "center", justifyContent: "center", color: p.color }}>
                          {p.icon}
                        </Box>
                        <Box>
                          <Typography variant="h6" sx={{ fontSize: "1rem", mb: 0.25 }}>{p.name}</Typography>
                          <Chip label={p.tag} size="small" sx={{ height: 22, fontSize: "0.7rem", bgcolor: "#f3f4f6" }} />
                        </Box>
                      </Box>
                      <Typography sx={{ color: "text.secondary", fontSize: "0.9rem", lineHeight: 1.7 }}>{p.desc}</Typography>
                      <Button
                        component={Link}
                        to="/products"
                        size="small"
                        sx={{ mt: 2, color: p.color, fontWeight: 600, px: 0, "&:hover": { bgcolor: "transparent" } }}
                        endIcon={<ArrowForwardIcon sx={{ fontSize: "14px !important" }} />}
                      >
                        Learn more
                      </Button>
                    </CardContent>
                  </Card>
                </M>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* ── Services ── */}
      <Box sx={{ bgcolor: "#fafafa", py: { xs: 5, md: 7 } }}>
        <Container>
          <Grid container spacing={5}>
            <Grid size={{ xs: 12, md: 5 }}>
              <M initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
                <Chip label="Services" size="small" sx={{ bgcolor: "#fff", fontWeight: 600, mb: 1.5 }} />
                <Typography variant="h3" sx={{ fontSize: { xs: "1.75rem", md: "2.25rem" }, mb: 2 }}>
                  Expert services to accelerate your growth
                </Typography>
                <Typography sx={{ color: "text.secondary", fontSize: "1rem", lineHeight: 1.8, mb: 3 }}>
                  From strategy to execution, our team of 500+ engineers delivers end-to-end technology solutions tailored to your industry.
                </Typography>
                <Button component={Link} to="/services" variant="contained" color="secondary" endIcon={<ArrowForwardIcon />}>
                  Explore Services
                </Button>
              </M>
            </Grid>
            <Grid size={{ xs: 12, md: 7 }}>
              <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
                {services.map((s, i) => (
                  <M key={s.title} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} transition={{ delay: i * 0.08 }}>
                    <Card>
                      <CardContent sx={{ display: "flex", gap: 2, alignItems: "flex-start", p: 2.5, "&:last-child": { pb: 2.5 } }}>
                        <Box sx={{ color: "#0d9488", mt: 0.25 }}>{s.icon}</Box>
                        <Box>
                          <Typography sx={{ fontWeight: 600, fontSize: "0.95rem", mb: 0.5 }}>{s.title}</Typography>
                          <Typography sx={{ color: "text.secondary", fontSize: "0.875rem", lineHeight: 1.6 }}>{s.desc}</Typography>
                        </Box>
                      </CardContent>
                    </Card>
                  </M>
                ))}
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>


      {/* ── Technology Partners ── */}
      <Box sx={{ py: { xs: 5, md: 7 }, borderBottom: "1px solid", borderColor: "divider" }}>
        <Container>
          <M initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} sx={{ textAlign: "center", mb: 5 }}>
            <Chip label="Partners" size="small" sx={{ bgcolor: "#f3f4f6", fontWeight: 600, mb: 1.5 }} />
            <Typography variant="h3" sx={{ fontSize: { xs: "1.75rem", md: "2.25rem" }, mb: 1 }}>
              Technology Partners
            </Typography>
            <Typography sx={{ color: "text.secondary", fontSize: "1rem", maxWidth: 520, mx: "auto" }}>
              We collaborate with leading technology platforms to deliver best-in-class solutions.
            </Typography>
          </M>
          <Grid container spacing={3} sx={{ justifyContent: "center" }}>
            {[
              { name: "AWS", color: "#FF9900", bg: "#fff7ed" },
              { name: "Microsoft Azure", color: "#0078D4", bg: "#eff6ff" },
              { name: "Google Cloud", color: "#4285F4", bg: "#eff6ff" },
              { name: "MongoDB", color: "#47A248", bg: "#f0fdf4" },
              { name: "Docker", color: "#2496ED", bg: "#eff6ff" },
              { name: "Kubernetes", color: "#326CE5", bg: "#eef2ff" },
            ].map((partner, i) => (
              <Grid key={partner.name} size={{ xs: 6, sm: 4, md: 2 }}>
                <M initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} transition={{ delay: i * 0.08 }}>
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: 1.5,
                      py: 3,
                      px: 2,
                      borderRadius: 3,
                      border: "1px solid",
                      borderColor: "divider",
                      bgcolor: "#fff",
                      transition: "all 0.3s ease",
                      "&:hover": {
                        borderColor: partner.color,
                        boxShadow: `0 8px 24px ${partner.color}15`,
                        transform: "translateY(-4px)",
                      },
                    }}
                  >
                    <Box
                      sx={{
                        width: 48,
                        height: 48,
                        borderRadius: 2,
                        bgcolor: partner.bg,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Box
                        sx={{
                          width: 12,
                          height: 12,
                          borderRadius: "50%",
                          bgcolor: partner.color,
                        }}
                      />
                    </Box>
                    <Typography sx={{ fontWeight: 600, fontSize: "0.85rem", color: "text.primary", textAlign: "center" }}>
                      {partner.name}
                    </Typography>
                  </Box>
                </M>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* ── Testimonials (#5) ── */}
      <Box sx={{ py: { xs: 5, md: 7 } }}>
        <Container>
          <M initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} sx={{ textAlign: "center", mb: 5 }}>
            <Chip label="Testimonials" size="small" sx={{ bgcolor: "#f3f4f6", fontWeight: 600, mb: 1.5 }} />
            <Typography variant="h3" sx={{ fontSize: { xs: "1.75rem", md: "2.25rem" }, mb: 1 }}>
              Loved by engineering teams
            </Typography>
            <Typography sx={{ color: "text.secondary", fontSize: "1rem" }}>
              See what our clients have to say about working with us.
            </Typography>
          </M>

          <Grid container spacing={3}>
            {testimonials.map((t, i) => (
              <Grid size={{ xs: 12, md: 4 }} key={t.name}>
                <M initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} transition={{ delay: i * 0.1 }}>
                  <Card sx={{ height: "100%" }}>
                    <CardContent sx={{ p: 3 }}>
                      <FormatQuoteIcon sx={{ color: "#0d9488", fontSize: 28, mb: 1, opacity: 0.5 }} />
                      <Box sx={{ display: "flex", gap: 0.25, mb: 2 }}>
                        {[...Array(5)].map((_, j) => (
                          <StarIcon key={j} sx={{ fontSize: 14, color: "#f59e0b" }} />
                        ))}
                      </Box>
                      <Typography sx={{ fontSize: "0.9rem", color: "text.secondary", lineHeight: 1.7, mb: 3, fontStyle: "italic" }}>
                        "{t.quote}"
                      </Typography>
                      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                        <Avatar sx={{ width: 36, height: 36, bgcolor: "#0d9488", fontSize: "0.8rem", fontWeight: 600 }}>
                          {t.name.split(" ").map((n) => n[0]).join("")}
                        </Avatar>
                        <Box>
                          <Typography sx={{ fontWeight: 600, fontSize: "0.85rem", lineHeight: 1.3 }}>{t.name}</Typography>
                          <Typography sx={{ fontSize: "0.75rem", color: "text.secondary" }}>
                            {t.title}, {t.company}
                          </Typography>
                        </Box>
                      </Box>
                    </CardContent>
                  </Card>
                </M>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* ── CTA ── */}
      <Box sx={{ pb: { xs: 5, md: 7 } }}>
        <Container>
          <M initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <Card sx={{ bgcolor: "#111827", border: "none", borderRadius: 4, p: { xs: 4, md: 5 }, textAlign: "center" }}>
              <Typography variant="h3" sx={{ color: "#fff", fontSize: { xs: "1.75rem", md: "2.25rem" }, mb: 1.5 }}>
                Ready to build something great?
              </Typography>
              <Typography sx={{ color: "#9ca3af", fontSize: "1.05rem", maxWidth: 500, mx: "auto", mb: 3.5, lineHeight: 1.7 }}>
                Let's discuss how Indiska Technologies can help you achieve your technology goals.
              </Typography>
              <Box sx={{ display: "flex", gap: 2, justifyContent: "center", flexWrap: "wrap" }}>
                <Button component={Link} to="/contact" variant="contained" color="secondary" size="large" endIcon={<ArrowForwardIcon />}>
                  Start a Conversation
                </Button>
                <Button component={Link} to="/products" variant="outlined" size="large" sx={{ borderColor: "rgba(255,255,255,0.2)", color: "#fff", "&:hover": { borderColor: "rgba(255,255,255,0.4)", bgcolor: "rgba(255,255,255,0.05)" } }}>
                  View Products
                </Button>
              </Box>
            </Card>
          </M>
        </Container>
      </Box>
    </Box>
  );
}
