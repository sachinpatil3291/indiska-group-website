import { useState, type FormEvent } from "react";
import Dialog from "@mui/material/Dialog";
import DialogContent from "@mui/material/DialogContent";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import { useAuth } from "../context/AuthContext";

interface LoginModalProps {
  open: boolean;
  onClose: () => void;
  onSwitchToSignup: () => void;
}

export default function LoginModal({
  open,
  onClose,
  onSwitchToSignup,
}: LoginModalProps) {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{ email?: string; password?: string }>(
    {},
  );

  const validate = () => {
    const next: typeof errors = {};
    if (!email) next.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(email)) next.email = "Enter a valid email";
    if (!password) next.password = "Password is required";
    else if (password.length < 6) next.password = "At least 6 characters";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    login(email, password);
    setEmail("");
    setPassword("");
    setErrors({});
  };

  const handleClose = () => {
    setEmail("");
    setPassword("");
    setErrors({});
    onClose();
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      maxWidth="xs"
      fullWidth
      slotProps={{
        paper: {
          sx: { borderRadius: "24px", overflow: "hidden" },
        },
      }}
    >
      <DialogContent sx={{ p: 0 }}>
        <Box sx={{ position: "relative", px: "32px", pt: "32px", pb: "36px" }}>
          <IconButton
            onClick={handleClose}
            sx={{ position: "absolute", top: 12, right: 12, color: "#767676" }}
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path
                d="M15 5L5 15M5 5l10 10"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </IconButton>

          <Typography
            sx={{
              fontFamily: '"Plus Jakarta Sans", sans-serif',
              fontWeight: 700,
              fontSize: "1.5rem",
              lineHeight: "2rem",
              color: "#1E1E1E",
              mb: "8px",
            }}
          >
            Welcome back
          </Typography>
          <Typography
            sx={{ fontSize: "0.875rem", color: "#767676", mb: "24px" }}
          >
            Log in to your IndiskaCare account
          </Typography>

          <Box
            component="form"
            onSubmit={handleSubmit}
            sx={{ display: "flex", flexDirection: "column", gap: "16px" }}
          >
            <TextField
              label="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              error={!!errors.email}
              helperText={errors.email}
              fullWidth
              size="small"
              sx={{ "& .MuiOutlinedInput-root": { borderRadius: "12px" } }}
            />
            <TextField
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              error={!!errors.password}
              helperText={errors.password}
              fullWidth
              size="small"
              sx={{ "& .MuiOutlinedInput-root": { borderRadius: "12px" } }}
            />

            <Typography
              sx={{
                fontSize: "0.8125rem",
                color: "#1b6a50",
                cursor: "pointer",
                alignSelf: "flex-end",
                mt: "-8px",
                "&:hover": { textDecoration: "underline" },
              }}
            >
              Forgot password?
            </Typography>

            <Button
              type="submit"
              variant="contained"
              fullWidth
              sx={{
                bgcolor: "#1b6a50",
                "&:hover": { bgcolor: "#165842" },
                borderRadius: "9999px",
                py: "12px",
                fontSize: "1rem",
                fontWeight: 700,
                mt: "8px",
              }}
            >
              Log in
            </Button>

            <Typography
              sx={{
                fontSize: "0.875rem",
                color: "#767676",
                textAlign: "center",
                mt: "8px",
              }}
            >
              Don&apos;t have an account?{" "}
              <Box
                component="span"
                onClick={onSwitchToSignup}
                sx={{
                  color: "#1b6a50",
                  fontWeight: 600,
                  cursor: "pointer",
                  "&:hover": { textDecoration: "underline" },
                }}
              >
                Sign up
              </Box>
            </Typography>
          </Box>
        </Box>
      </DialogContent>
    </Dialog>
  );
}
