import { useState, type FormEvent } from "react";
import Dialog from "@mui/material/Dialog";
import DialogContent from "@mui/material/DialogContent";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import { useAuth } from "../context/AuthContext";

interface SignupModalProps {
  open: boolean;
  onClose: () => void;
  onSwitchToLogin: () => void;
}

export default function SignupModal({
  open,
  onClose,
  onSwitchToLogin,
}: SignupModalProps) {
  const { signup } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [role, setRole] = useState<"seeker" | "provider">("seeker");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const next: Record<string, string> = {};
    if (!name.trim()) next.name = "Name is required";
    if (!email) next.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(email)) next.email = "Enter a valid email";
    if (!password) next.password = "Password is required";
    else if (password.length < 6) next.password = "At least 6 characters";
    if (password !== confirmPassword)
      next.confirmPassword = "Passwords don't match";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    signup(name, email, password, role);
    setName("");
    setEmail("");
    setPassword("");
    setConfirmPassword("");
    setRole("seeker");
    setErrors({});
  };

  const handleClose = () => {
    setName("");
    setEmail("");
    setPassword("");
    setConfirmPassword("");
    setRole("seeker");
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
            Create your account
          </Typography>
          <Typography
            sx={{ fontSize: "0.875rem", color: "#767676", mb: "24px" }}
          >
            Join IndiskaCare to find or provide expert care
          </Typography>

          <Box sx={{ display: "flex", gap: "12px", mb: "20px" }}>
            {[
              {
                value: "seeker" as const,
                label: "Looking for care",
                icon: "🔍",
              },
              {
                value: "provider" as const,
                label: "Providing care",
                icon: "💼",
              },
            ].map((option) => (
              <Box
                key={option.value}
                onClick={() => setRole(option.value)}
                sx={{
                  flex: 1,
                  border: "2px solid",
                  borderColor: role === option.value ? "#1b6a50" : "#e8e4dc",
                  borderRadius: "14px",
                  p: "16px",
                  cursor: "pointer",
                  textAlign: "center",
                  transition: "all 0.2s",
                  bgcolor:
                    role === option.value
                      ? "rgba(27, 106, 80, 0.04)"
                      : "transparent",
                  "&:hover": {
                    borderColor: role === option.value ? "#1b6a50" : "#bbb",
                  },
                }}
              >
                <Typography sx={{ fontSize: "1.25rem", mb: "4px" }}>
                  {option.icon}
                </Typography>
                <Typography
                  sx={{
                    fontSize: "0.8125rem",
                    fontWeight: role === option.value ? 700 : 500,
                    color: role === option.value ? "#1b6a50" : "#767676",
                  }}
                >
                  {option.label}
                </Typography>
              </Box>
            ))}
          </Box>

          <Box
            component="form"
            onSubmit={handleSubmit}
            sx={{ display: "flex", flexDirection: "column", gap: "14px" }}
          >
            <TextField
              label="Full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              error={!!errors.name}
              helperText={errors.name}
              fullWidth
              size="small"
              sx={{ "& .MuiOutlinedInput-root": { borderRadius: "12px" } }}
            />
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
            <TextField
              label="Confirm password"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              error={!!errors.confirmPassword}
              helperText={errors.confirmPassword}
              fullWidth
              size="small"
              sx={{ "& .MuiOutlinedInput-root": { borderRadius: "12px" } }}
            />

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
                mt: "6px",
              }}
            >
              Create account
            </Button>

            <Typography
              sx={{
                fontSize: "0.875rem",
                color: "#767676",
                textAlign: "center",
                mt: "4px",
              }}
            >
              Already have an account?{" "}
              <Box
                component="span"
                onClick={onSwitchToLogin}
                sx={{
                  color: "#1b6a50",
                  fontWeight: 600,
                  cursor: "pointer",
                  "&:hover": { textDecoration: "underline" },
                }}
              >
                Log in
              </Box>
            </Typography>
          </Box>
        </Box>
      </DialogContent>
    </Dialog>
  );
}
