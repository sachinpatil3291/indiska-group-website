import { Link } from "react-router-dom";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import HomeIcon from "@mui/icons-material/Home";

export default function NotFoundPage() {
  return (
    <Container>
      <Box sx={{ textAlign: "center", py: { xs: 10, md: 16 } }}>
        <Typography
          sx={{
            fontSize: { xs: "6rem", md: "9rem" },
            fontWeight: 800,
            fontFamily: '"Plus Jakarta Sans"',
            background: "linear-gradient(135deg, #0d9488, #06b6d4)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            lineHeight: 1,
            mb: 2,
          }}
        >
          404
        </Typography>
        <Typography variant="h4" sx={{ mb: 1.5 }}>
          Page not found
        </Typography>
        <Typography sx={{ color: "text.secondary", fontSize: "1.05rem", maxWidth: 420, mx: "auto", mb: 4, lineHeight: 1.7 }}>
          The page you're looking for doesn't exist or has been moved. Let's get you back on track.
        </Typography>
        <Button
          component={Link}
          to="/"
          variant="contained"
          color="secondary"
          size="large"
          startIcon={<HomeIcon />}
        >
          Back to Home
        </Button>
      </Box>
    </Container>
  );
}
