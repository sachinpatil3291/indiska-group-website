import { Link } from "react-router-dom";
import IndiskaLogo from "./IndiskaLogo";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import IconButton from "@mui/material/IconButton";
import Divider from "@mui/material/Divider";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import XIcon from "@mui/icons-material/X";

const groups = [
  {
    title: "Products",
    links: [
      { label: "Indiska Pulse", href: "/products" },
      { label: "Indiska Hub", href: "/products" },
      { label: "Indiska Shield", href: "/products" },
      { label: "Indiska Flow", href: "/products" },
      { label: "Pricing", href: "/products" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "IT Consulting", href: "/services" },
      { label: "Product Development", href: "/services" },
      { label: "Cloud & DevOps", href: "/services" },
      { label: "AI & ML", href: "/services" },
      { label: "Digital Transformation", href: "/services" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Careers", href: "/about" },
      { label: "Blog", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "Partners", href: "/about" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/about" },
      { label: "Terms of Service", href: "/about" },
      { label: "Cookie Policy", href: "/about" },
      { label: "Security", href: "/about" },
    ],
  },
];

export default function Footer() {
  return (
    <Box sx={{ bgcolor: "#111827", color: "#d1d5db", pt: 6, pb: 3 }}>
      <Container>
        <Grid container spacing={6}>
          {/* Brand */}
          <Grid size={{ xs: 12, md: 4 }}>
            <Box sx={{ mb: 2 }}>
              <IndiskaLogo size="md" variant="light" />
            </Box>
            <Typography
              sx={{
                fontSize: "0.875rem",
                lineHeight: 1.7,
                maxWidth: 320,
                mb: 3,
              }}
            >
              Engineering world-class digital products and enterprise solutions
              that help businesses scale.
            </Typography>
            <Box sx={{ display: "flex", gap: 1 }}>
              <IconButton
                size="small"
                sx={{ color: "#9ca3af", "&:hover": { color: "#fff" } }}
              >
                <GitHubIcon fontSize="small" />
              </IconButton>
              <IconButton
                size="small"
                sx={{ color: "#9ca3af", "&:hover": { color: "#fff" } }}
              >
                <LinkedInIcon fontSize="small" />
              </IconButton>
              <IconButton
                size="small"
                sx={{ color: "#9ca3af", "&:hover": { color: "#fff" } }}
              >
                <XIcon fontSize="small" />
              </IconButton>
            </Box>
          </Grid>

          {/* Link groups */}
          {groups.map((group) => (
            <Grid size={{ xs: 6, sm: 3, md: 2 }} key={group.title}>
              <Typography
                sx={{
                  fontWeight: 600,
                  color: "#fff",
                  fontSize: "0.8rem",
                  textTransform: "uppercase",
                  letterSpacing: 1,
                  mb: 2,
                }}
              >
                {group.title}
              </Typography>
              {group.links.map((link) => (
                <Typography
                  key={link.label}
                  component={Link}
                  to={link.href}
                  sx={{
                    display: "block",
                    fontSize: "0.875rem",
                    color: "#9ca3af",
                    textDecoration: "none",
                    mb: 1.25,
                    "&:hover": { color: "#fff" },
                  }}
                >
                  {link.label}
                </Typography>
              ))}
            </Grid>
          ))}
        </Grid>

        <Divider sx={{ borderColor: "rgba(255,255,255,0.08)", my: 4 }} />

        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 2,
          }}
        >
          <Typography sx={{ fontSize: "0.8rem", color: "#6b7280" }}>
            &copy; 2026 Indiska Technologies Pvt. Ltd. All rights reserved.
          </Typography>
          <Typography sx={{ fontSize: "0.8rem", color: "#6b7280" }}>
            Pune &middot; Mumbai
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
