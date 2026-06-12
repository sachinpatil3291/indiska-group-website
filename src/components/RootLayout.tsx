import { useState, useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import Box from "@mui/material/Box";
import Fab from "@mui/material/Fab";
import Fade from "@mui/material/Fade";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import Header from "./Header";
import Footer from "./Footer";

function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 400);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <Fade in={show}>
      <Fab
        size="small"
        aria-label="back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        sx={{
          position: "fixed",
          bottom: 32,
          right: 32,
          bgcolor: "#0d9488",
          color: "#fff",
          "&:hover": { bgcolor: "#0f766e" },
          boxShadow: "0 4px 14px rgba(13,148,136,0.35)",
        }}
      >
        <KeyboardArrowUpIcon />
      </Fab>
    </Fade>
  );
}

const MotionBox = motion.create(Box);

export default function RootLayout() {
  const location = useLocation();
  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#fff" }}>
      <Header />
      <AnimatePresence mode="wait">
        <MotionBox
          key={location.pathname}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
        >
          <Outlet />
        </MotionBox>
      </AnimatePresence>
      <Footer />
      <BackToTop />
    </Box>
  );
}
