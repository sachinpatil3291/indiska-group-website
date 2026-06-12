import { useState, useRef, useEffect, useCallback } from "react";
import { Link, useNavigate } from "react-router-dom";
import IndiskaLogo from "./IndiskaLogo";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Popper from "@mui/material/Popper";
import Paper from "@mui/material/Paper";
import Fade from "@mui/material/Fade";
import ClickAwayListener from "@mui/material/ClickAwayListener";
import IconButton from "@mui/material/IconButton";
import Drawer from "@mui/material/Drawer";
import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import Collapse from "@mui/material/Collapse";
import Divider from "@mui/material/Divider";
import Container from "@mui/material/Container";
import Chip from "@mui/material/Chip";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import ExpandLess from "@mui/icons-material/ExpandLess";
import ExpandMore from "@mui/icons-material/ExpandMore";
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

const megaMenuData: Record<
  string,
  {
    columns: { heading: string; items: { icon: React.ReactNode; title: string; desc: string; href: string }[] }[];
    cta?: { label: string; desc: string; href: string; badge?: string };
    bottomLinks?: { label: string; href: string }[];
  }
> = {
  Products: {
    columns: [
      {
        heading: "SaaS Platform",
        items: [
          { icon: <MonitorHeartIcon sx={{ color: "#0d9488" }} />, title: "Indiska Pulse", desc: "Real-time monitoring & analytics", href: "/products" },
          { icon: <HubIcon sx={{ color: "#2563eb" }} />, title: "Indiska Hub", desc: "Unified collaboration workspace", href: "/products" },
          { icon: <ShieldIcon sx={{ color: "#9333ea" }} />, title: "Indiska Shield", desc: "Enterprise cybersecurity suite", href: "/products" },
          { icon: <AccountTreeIcon sx={{ color: "#ea580c" }} />, title: "Indiska Flow", desc: "Workflow automation engine", href: "/products" },
        ],
      },
    ],
    cta: { label: "Indiska Pulse v2.0", desc: "Now with AI-powered anomaly detection and predictive insights.", href: "/products", badge: "New" },
    bottomLinks: [
      { label: "View all products", href: "/products" },
      { label: "Pricing", href: "/products" },
      { label: "Compare plans", href: "/products" },
    ],
  },
  Solutions: {
    columns: [
      {
        heading: "Services",
        items: [
          { icon: <GroupsIcon sx={{ color: "#0d9488" }} />, title: "IT Consulting", desc: "Strategy & advisory services", href: "/services" },
          { icon: <CodeIcon sx={{ color: "#2563eb" }} />, title: "Product Development", desc: "Full-cycle software delivery", href: "/services" },
          { icon: <CloudIcon sx={{ color: "#0ea5e9" }} />, title: "Cloud & DevOps", desc: "Infrastructure modernization", href: "/services" },
        ],
      },
      {
        heading: "Capabilities",
        items: [
          { icon: <PsychologyIcon sx={{ color: "#9333ea" }} />, title: "AI & Machine Learning", desc: "Intelligent automation solutions", href: "/services" },
          { icon: <TransformIcon sx={{ color: "#ea580c" }} />, title: "Digital Transformation", desc: "End-to-end business modernization", href: "/services" },
        ],
      },
    ],
    cta: { label: "Free Consultation", desc: "Book a 30-min strategy session with our experts.", href: "/contact" },
    bottomLinks: [
      { label: "All services", href: "/services" },
      { label: "Industries we serve", href: "/industries" },
      { label: "Case studies", href: "/about" },
    ],
  },
};

export default function Header() {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const navigate = useNavigate();

  const openMenu = (key: string, el: HTMLElement) => {
    clearTimeout(closeTimer.current);
    setAnchorEl(el);
    setActiveMenu(key);
  };

  const startClose = () => {
    closeTimer.current = setTimeout(() => {
      setActiveMenu(null);
      setAnchorEl(null);
    }, 200);
  };

  const cancelClose = () => clearTimeout(closeTimer.current);

  const close = () => {
    setActiveMenu(null);
    setAnchorEl(null);
  };

  const menu = activeMenu ? megaMenuData[activeMenu] : null;
  const menuRef = useRef<HTMLDivElement>(null);

  const handleMenuItemKeyDown = useCallback(
    (e: React.KeyboardEvent, href: string) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        navigate(href);
        close();
      } else if (e.key === "Escape") {
        close();
      }
    },
    [navigate],
  );

  useEffect(() => {
    if (!activeMenu) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        close();
      }
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [activeMenu]);

  useEffect(() => {
    if (activeMenu && menuRef.current) {
      const firstItem = menuRef.current.querySelector<HTMLElement>('[role="menuitem"]');
      if (firstItem) {
        requestAnimationFrame(() => firstItem.focus());
      }
    }
  }, [activeMenu]);

  return (
    <>
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          bgcolor: "rgba(255,255,255,0.85)",
          backdropFilter: "blur(12px)",
          borderBottom: "1px solid",
          borderColor: "divider",
        }}
      >
        <Container>
          <Toolbar disableGutters sx={{ height: 72, justifyContent: "space-between" }}>
            <Box
              component={Link}
              to="/"
              sx={{ display: "flex", alignItems: "center", textDecoration: "none" }}
            >
              <IndiskaLogo size="md" variant="dark" />
            </Box>

            <Box sx={{ display: { xs: "none", md: "flex" }, alignItems: "center", gap: 1 }}>
              {Object.keys(megaMenuData).map((key) => (
                <Button
                  key={key}
                  aria-haspopup="true"
                  aria-expanded={activeMenu === key}
                  onMouseEnter={(e) => openMenu(key, e.currentTarget)}
                  onMouseLeave={startClose}
                  onClick={(e) => openMenu(key, e.currentTarget)}
                  endIcon={
                    <KeyboardArrowDownIcon
                      sx={{
                        fontSize: "18px !important",
                        transition: "transform 0.2s",
                        transform: activeMenu === key ? "rotate(180deg)" : "none",
                      }}
                    />
                  }
                  sx={{
                    color: activeMenu === key ? "secondary.main" : "text.primary",
                    fontWeight: 600,
                    fontSize: "0.95rem",
                    px: 1.5,
                    "&:hover": { bgcolor: "transparent", color: "secondary.main" },
                  }}
                >
                  {key}
                </Button>
              ))}
              {[
                { label: "Industries", href: "/industries" },
                { label: "About", href: "/about" },
              ].map((item) => (
                <Button
                  key={item.label}
                  component={Link}
                  to={item.href}
                  sx={{
                    color: "text.primary",
                    fontWeight: 600,
                    fontSize: "0.95rem",
                    px: 1.5,
                    "&:hover": { bgcolor: "transparent", color: "secondary.main" },
                  }}
                >
                  {item.label}
                </Button>
              ))}
            </Box>

            <Box sx={{ display: { xs: "none", md: "flex" }, alignItems: "center", gap: 1.5 }}>
              <Button
                component={Link}
                to="/contact"
                variant="contained"
                color="secondary"
                sx={{ borderRadius: 2, fontSize: "0.875rem" }}
              >
                Contact Us
              </Button>
            </Box>

            <IconButton sx={{ display: { md: "none" } }} onClick={() => setMobileOpen(true)}>
              <MenuIcon />
            </IconButton>
          </Toolbar>
        </Container>
      </AppBar>

      {/* Mega Menu */}
      <Popper
        open={!!activeMenu}
        anchorEl={anchorEl}
        placement="bottom-start"
        transition
        sx={{ zIndex: 1300, pt: 1 }}
        modifiers={[{ name: "offset", options: { offset: [-100, 4] } }]}
      >
        {({ TransitionProps }) => (
          <Fade {...TransitionProps} timeout={200}>
            <div>
              <ClickAwayListener onClickAway={close}>
                <Paper
                  ref={menuRef}
                  role="menu"
                  onKeyDown={(e: React.KeyboardEvent) => { if (e.key === "Escape") close(); }}
                  onMouseEnter={cancelClose}
                  onMouseLeave={startClose}
                  sx={{
                    width: menu && menu.columns.length > 1 ? 720 : 580,
                    borderRadius: 3,
                    border: "1px solid",
                    borderColor: "divider",
                    boxShadow: "0 20px 60px rgba(0,0,0,0.08)",
                    overflow: "hidden",
                  }}
                >
                  {menu && (
                    <Box sx={{ display: "flex" }}>
                      <Box sx={{ flex: 1, p: 2.5, display: "flex", gap: 3 }}>
                        {menu.columns.map((col) => (
                          <Box key={col.heading} sx={{ flex: 1 }}>
                            <Typography
                              variant="overline"
                              sx={{
                                color: "text.secondary",
                                fontSize: "0.7rem",
                                fontWeight: 600,
                                letterSpacing: 1.2,
                                mb: 1.5,
                                display: "block",
                                px: 1.5,
                              }}
                            >
                              {col.heading}
                            </Typography>
                            {col.items.map((item) => (
                              <Box
                                key={item.title}
                                role="menuitem"
                                tabIndex={0}
                                onClick={() => { navigate(item.href); close(); }}
                                onKeyDown={(e: React.KeyboardEvent) => handleMenuItemKeyDown(e, item.href)}
                                sx={{
                                  display: "flex",
                                  gap: 1.5,
                                  p: 1.5,
                                  borderRadius: 2,
                                  cursor: "pointer",
                                  "&:hover": { bgcolor: "#f3f4f6" },
                                }}
                              >
                                <Box sx={{ mt: 0.25 }}>{item.icon}</Box>
                                <Box>
                                  <Typography sx={{ fontWeight: 600, fontSize: "0.875rem", color: "text.primary", lineHeight: 1.3 }}>
                                    {item.title}
                                  </Typography>
                                  <Typography sx={{ fontSize: "0.8rem", color: "text.secondary", lineHeight: 1.3, mt: 0.25 }}>
                                    {item.desc}
                                  </Typography>
                                </Box>
                              </Box>
                            ))}
                          </Box>
                        ))}
                      </Box>

                      {menu.cta && (
                        <Box
                          sx={{
                            width: 220,
                            bgcolor: "#f9fafb",
                            p: 2.5,
                            borderLeft: "1px solid",
                            borderColor: "divider",
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "center",
                          }}
                        >
                          {menu.cta.badge && (
                            <Chip
                              label={menu.cta.badge}
                              size="small"
                              sx={{ bgcolor: "#ccfbf1", color: "#0d9488", fontWeight: 600, mb: 1.5, width: "fit-content" }}
                            />
                          )}
                          <Typography sx={{ fontWeight: 700, fontSize: "0.9rem", mb: 0.75, color: "text.primary" }}>
                            {menu.cta.label}
                          </Typography>
                          <Typography sx={{ fontSize: "0.8rem", color: "text.secondary", lineHeight: 1.5, mb: 2 }}>
                            {menu.cta.desc}
                          </Typography>
                          <Button
                            size="small"
                            onClick={() => { navigate(menu.cta!.href); close(); }}
                            sx={{
                              color: "secondary.main",
                              fontWeight: 600,
                              fontSize: "0.8rem",
                              justifyContent: "flex-start",
                              p: 0,
                              "&:hover": { bgcolor: "transparent" },
                            }}
                            endIcon={<ArrowForwardIcon sx={{ fontSize: "14px !important" }} />}
                          >
                            Learn more
                          </Button>
                        </Box>
                      )}
                    </Box>
                  )}

                  {menu?.bottomLinks && (
                    <Box
                      sx={{
                        borderTop: "1px solid",
                        borderColor: "divider",
                        px: 2.5,
                        py: 1.5,
                        display: "flex",
                        gap: 3,
                        bgcolor: "#fafafa",
                      }}
                    >
                      {menu.bottomLinks.map((link) => (
                        <Typography
                          key={link.label}
                          onClick={() => { navigate(link.href); close(); }}
                          sx={{
                            fontSize: "0.8rem",
                            color: "text.secondary",
                            cursor: "pointer",
                            fontWeight: 500,
                            "&:hover": { color: "secondary.main" },
                          }}
                        >
                          {link.label}
                        </Typography>
                      ))}
                    </Box>
                  )}
                </Paper>
              </ClickAwayListener>
            </div>
          </Fade>
        )}
      </Popper>

      {/* Mobile Drawer */}
      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        slotProps={{ paper: { sx: { width: "100%", maxWidth: 380 } } }}
      >
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", p: 2 }}>
          <Typography variant="h6" sx={{ fontWeight: 700 }}>Menu</Typography>
          <IconButton onClick={() => setMobileOpen(false)}><CloseIcon /></IconButton>
        </Box>
        <Divider />
        <List sx={{ px: 1 }}>
          {Object.entries(megaMenuData).map(([key, data]) => (
            <Box key={key}>
              <ListItemButton onClick={() => setMobileExpanded(mobileExpanded === key ? null : key)}>
                <ListItemText primary={key} slotProps={{ primary: { sx: { fontWeight: 600 } } }} />
                {mobileExpanded === key ? <ExpandLess /> : <ExpandMore />}
              </ListItemButton>
              <Collapse in={mobileExpanded === key}>
                <List disablePadding>
                  {data.columns.flatMap((col) => col.items).map((item) => (
                    <ListItemButton
                      key={item.title}
                      sx={{ pl: 4 }}
                      onClick={() => { navigate(item.href); setMobileOpen(false); }}
                    >
                      <ListItemText
                        primary={item.title}
                        secondary={item.desc}
                        slotProps={{ primary: { sx: { fontSize: "0.9rem", fontWeight: 500 } }, secondary: { sx: { fontSize: "0.8rem" } } }}
                      />
                    </ListItemButton>
                  ))}
                </List>
              </Collapse>
            </Box>
          ))}
          {[
            { label: "Industries", href: "/industries" },
            { label: "About", href: "/about" },
            { label: "Contact", href: "/contact" },
          ].map((item) => (
            <ListItemButton
              key={item.label}
              onClick={() => { navigate(item.href); setMobileOpen(false); }}
            >
              <ListItemText primary={item.label} slotProps={{ primary: { sx: { fontWeight: 600 } } }} />
            </ListItemButton>
          ))}
        </List>
      </Drawer>
    </>
  );
}
