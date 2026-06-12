import { useState } from "react";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Grid from "@mui/material/Grid";
import Chip from "@mui/material/Chip";
import TextField from "@mui/material/TextField";
import MenuItem from "@mui/material/MenuItem";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import SendIcon from "@mui/icons-material/Send";
import BusinessIcon from "@mui/icons-material/Business";
import { motion } from "framer-motion";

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
    transition: { staggerChildren: 0.15 },
  },
};

const subjectOptions = [
  "General Inquiry",
  "Product Demo",
  "Partnership",
  "Careers",
  "Support",
];

interface ContactFormState {
  fullName: string;
  email: string;
  company: string;
  subject: string;
  message: string;
}

const contactMethods = [
  {
    icon: <EmailIcon sx={{ fontSize: 32, color: "#0d9488" }} />,
    label: "Email",
    value: "indiskaenterprises@gmail.com",
  },
  {
    icon: <PhoneIcon sx={{ fontSize: 32, color: "#0d9488" }} />,
    label: "Phone",
    value: "+91 0000000000",
  },
  {
    icon: <LocationOnIcon sx={{ fontSize: 32, color: "#0d9488" }} />,
    label: "Visit",
    value: "Pune, India",
  },
];

const offices = [
  {
    city: "Pune HQ",
    address: "Pune, Maharashtra ",
  },
  {
    city: "Mumbai",
    address: "Mumbai, Maharashtra",
  },
];

export default function ContactPage() {
  const [form, setForm] = useState<ContactFormState>({
    fullName: "",
    email: "",
    company: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState<
    Partial<Record<keyof ContactFormState, string>>
  >({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): Partial<Record<keyof ContactFormState, string>> => {
    const newErrors: Partial<Record<keyof ContactFormState, string>> = {};
    if (!form.fullName.trim()) {
      newErrors.fullName = "Name is required";
    }
    if (!form.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Please enter a valid email address";
    }
    if (!form.message.trim()) {
      newErrors.message = "Message is required";
    }
    return newErrors;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    // Clear the error for the field being edited
    if (errors[name as keyof ContactFormState]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
    // Reset form after successful submission
    setForm({
      fullName: "",
      email: "",
      company: "",
      subject: "",
      message: "",
    });
  };

  return (
    <Box sx={{ bgcolor: "#fafafa", minHeight: "100vh" }}>
      {/* ── Hero ── */}
      <Box
        sx={{
          bgcolor: "#f0fdf4",
          pt: { xs: 5, md: 6 },
          pb: { xs: 5, md: 7 },
          textAlign: "center",
        }}
      >
        <Container maxWidth="md">
          <MotionBox
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <Chip
              label="Contact Us"
              sx={{
                bgcolor: "#ccfbf1",
                color: "#0d9488",
                fontWeight: 600,
                mb: 3,
                fontSize: "0.85rem",
              }}
            />
            <Typography
              variant="h2"
              sx={{
                fontWeight: 800,
                color: "#111827",
                mb: 2,
                fontSize: { xs: "2rem", md: "3rem" },
              }}
            >
              Get in Touch
            </Typography>
            <Typography
              variant="h6"
              sx={{
                color: "#6b7280",
                fontWeight: 400,
                maxWidth: 560,
                mx: "auto",
                lineHeight: 1.7,
              }}
            >
              Have a question, idea, or partnership opportunity? We'd love to
              hear from you. Reach out and our team will get back to you
              promptly.
            </Typography>
          </MotionBox>
        </Container>
      </Box>

      {/* ── Contact Method Cards ── */}
      <Container maxWidth="lg" sx={{ mt: -6, position: "relative", zIndex: 2 }}>
        <MotionBox
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <Grid container spacing={3}>
            {contactMethods.map((method) => (
              <Grid key={method.label} size={{ xs: 12, md: 4 }}>
                <MotionCard
                  variants={fadeUp}
                  sx={{
                    textAlign: "center",
                    py: 4,
                    px: 3,
                    borderRadius: 3,
                    boxShadow: "0 4px 24px rgba(0,0,0,0.06)",
                    border: "1px solid #e5e7eb",
                    bgcolor: "#fff",
                    "&:hover": {
                      boxShadow: "0 8px 32px rgba(22,163,74,0.10)",
                      borderColor: "#0d9488",
                    },
                    transition: "all 0.3s ease",
                  }}
                >
                  <CardContent>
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
                        mb: 2,
                      }}
                    >
                      {method.icon}
                    </Box>
                    <Typography
                      variant="subtitle1"
                      sx={{ fontWeight: 700, color: "#111827", mb: 0.5 }}
                    >
                      {method.label}
                    </Typography>
                    <Typography sx={{ color: "#6b7280", fontSize: "0.95rem" }}>
                      {method.value}
                    </Typography>
                  </CardContent>
                </MotionCard>
              </Grid>
            ))}
          </Grid>
        </MotionBox>
      </Container>

      {/* ── Form + Offices ── */}
      <Container maxWidth="lg" sx={{ py: { xs: 5, md: 7 } }}>
        <Grid container spacing={4}>
          {/* Contact Form */}
          <Grid size={{ xs: 12, md: 7 }}>
            <MotionCard
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              sx={{
                borderRadius: 3,
                boxShadow: "0 4px 24px rgba(0,0,0,0.06)",
                border: "1px solid #e5e7eb",
                bgcolor: "#fff",
              }}
            >
              <CardContent sx={{ p: { xs: 3, md: 5 } }}>
                <Typography
                  variant="h5"
                  sx={{ fontWeight: 700, color: "#111827", mb: 1 }}
                >
                  Send Us a Message
                </Typography>
                <Typography sx={{ color: "#6b7280", mb: 4 }}>
                  Fill out the form below and we'll respond within 24 hours.
                </Typography>

                <Box
                  component="form"
                  onSubmit={handleSubmit}
                  sx={{ display: "flex", flexDirection: "column", gap: 3 }}
                >
                  <Grid container spacing={3}>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <TextField
                        fullWidth
                        label="Full Name"
                        name="fullName"
                        value={form.fullName}
                        onChange={handleChange}
                        required
                        variant="outlined"
                        error={!!errors.fullName}
                        helperText={errors.fullName}
                      />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <TextField
                        fullWidth
                        label="Email"
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        required
                        variant="outlined"
                        error={!!errors.email}
                        helperText={errors.email}
                      />
                    </Grid>
                  </Grid>

                  <Grid container spacing={3}>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <TextField
                        fullWidth
                        label="Company"
                        name="company"
                        value={form.company}
                        onChange={handleChange}
                        variant="outlined"
                      />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <TextField
                        fullWidth
                        select
                        label="Subject"
                        name="subject"
                        value={form.subject}
                        onChange={handleChange}
                        required
                        variant="outlined"
                      >
                        {subjectOptions.map((option) => (
                          <MenuItem key={option} value={option}>
                            {option}
                          </MenuItem>
                        ))}
                      </TextField>
                    </Grid>
                  </Grid>

                  <TextField
                    fullWidth
                    label="Message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                    multiline
                    rows={4}
                    variant="outlined"
                    error={!!errors.message}
                    helperText={errors.message}
                  />

                  <Button
                    type="submit"
                    variant="contained"
                    endIcon={<SendIcon />}
                    sx={{
                      bgcolor: "#0d9488",
                      color: "#fff",
                      fontWeight: 600,
                      textTransform: "none",
                      fontSize: "1rem",
                      px: 4,
                      py: 1.5,
                      borderRadius: 2,
                      alignSelf: "flex-start",
                      "&:hover": { bgcolor: "#15803d" },
                    }}
                  >
                    Send Message
                  </Button>
                </Box>
              </CardContent>
            </MotionCard>
          </Grid>

          {/* Office Locations */}
          <Grid size={{ xs: 12, md: 5 }}>
            <MotionBox
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              sx={{ display: "flex", flexDirection: "column", gap: 3 }}
            >
              <Typography
                variant="h5"
                sx={{ fontWeight: 700, color: "#111827", mb: 1 }}
              >
                Our Offices
              </Typography>

              {offices.map((office) => (
                <MotionCard
                  key={office.city}
                  variants={fadeUp}
                  sx={{
                    borderRadius: 3,
                    boxShadow: "0 4px 24px rgba(0,0,0,0.06)",
                    border: "1px solid #e5e7eb",
                    bgcolor: "#fff",
                    "&:hover": {
                      boxShadow: "0 8px 32px rgba(22,163,74,0.10)",
                      borderColor: "#0d9488",
                    },
                    transition: "all 0.3s ease",
                  }}
                >
                  <CardContent
                    sx={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: 2,
                      p: 3,
                      "&:last-child": { pb: 3 },
                    }}
                  >
                    <Box
                      sx={{
                        width: 48,
                        height: 48,
                        borderRadius: "50%",
                        bgcolor: "#f0fdf4",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      <BusinessIcon sx={{ color: "#0d9488", fontSize: 24 }} />
                    </Box>
                    <Box>
                      <Typography
                        variant="subtitle1"
                        sx={{ fontWeight: 700, color: "#111827", mb: 0.5 }}
                      >
                        {office.city}
                      </Typography>
                      <Typography
                        sx={{
                          color: "#6b7280",
                          fontSize: "0.9rem",
                          lineHeight: 1.6,
                        }}
                      >
                        {office.address}
                      </Typography>
                    </Box>
                  </CardContent>
                </MotionCard>
              ))}
            </MotionBox>
          </Grid>
        </Grid>
      </Container>

      {/* ── Success Snackbar ── */}
      <Snackbar
        open={submitted}
        autoHideDuration={6000}
        onClose={() => setSubmitted(false)}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          onClose={() => setSubmitted(false)}
          severity="success"
          variant="filled"
          sx={{ width: "100%" }}
        >
          Message sent! We'll get back to you within 24 hours.
        </Alert>
      </Snackbar>
    </Box>
  );
}
