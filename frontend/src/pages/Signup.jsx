import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Container,
  Box,
  TextField,
  Typography,
  IconButton,
  InputAdornment,
  Button,
  Alert,
} from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import api from "../api/axiosConfig";

// Block emoji + invalid chars in username
const cleanUsername = (value) => value.replace(/[^A-Za-z\s]/g, "");

// Block emojis & special chars in email (only allow letters, numbers, @, ., -, _)
const cleanEmail = (value) => value.replace(/[^a-zA-Z0-9@._-]/g, "");

export default function Signup() {
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [bgColor, setBgColor] = useState(
    "linear-gradient(to right, #6a11cb, #2575fc)"
  );
  const [successMsg, setSuccessMsg] = useState("");
  const [serverError, setServerError] = useState("");
  const navigate = useNavigate();

  // Dynamic background
  useEffect(() => {
    const colors = [
      "linear-gradient(to right, #6a11cb, #2575fc)",
      "linear-gradient(to right, #ff512f, #dd2476)",
      "linear-gradient(to right, #00b09b, #96c93d)",
      "linear-gradient(to right, #fc4a1a, #f7b733)",
    ];
    let i = 0;
    const interval = setInterval(() => {
      setBgColor(colors[i % colors.length]);
      i++;
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // Validation
  const emailRegex = /^[\w.-]+@([\w-]+\.)+[A-Za-z]{2,4}$/;
  const passwordRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*]).{8,}$/;

  const validate = () => {
    const errs = {};
    if (!form.username.trim()) errs.username = "Username is required";
    if (!emailRegex.test(form.email)) errs.email = "Enter a valid email";
    if (!passwordRegex.test(form.password))
      errs.password =
        "Password must be 8+ chars, include uppercase, lowercase, number & special char";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleChange = (e) => {
    let { name, value } = e.target;
    if (name === "username") value = cleanUsername(value);
    if (name === "email") value = cleanEmail(value);
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      setServerError("");
      setSuccessMsg("");
      await api.post("/auth/signup", form);

      // ✅ Show success message
      setSuccessMsg("Signup successful! Redirecting to login...");
      setTimeout(() => {
        navigate("/login");
      }, 2000); // wait 2 sec before redirect
    } catch (err) {
      setServerError(err.response?.data?.message || "Signup failed");
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: bgColor,
        transition: "background 1s ease",
      }}
    >
      <Container maxWidth="xs">
        <Box sx={{ p: 4, bgcolor: "white", borderRadius: 3, boxShadow: 4 }}>
          <Typography variant="h4" align="center" gutterBottom>
            Sign Up
          </Typography>

          {/* ✅ Show success or error */}
          {successMsg && (
            <Alert severity="success" sx={{ mb: 2 }}>
              {successMsg}
            </Alert>
          )}
          {serverError && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {serverError}
            </Alert>
          )}

          <form onSubmit={handleSubmit}>
            <TextField
              fullWidth
              margin="normal"
              label="Username"
              name="username"
              value={form.username}
              onChange={handleChange}
              error={!!errors.username}
              helperText={errors.username}
              required
            />
            <TextField
              fullWidth
              margin="normal"
              label="Email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              error={!!errors.email}
              helperText={errors.email}
              required
            />
            <TextField
              fullWidth
              margin="normal"
              label="Password"
              name="password"
              type={showPassword ? "text" : "password"}
              value={form.password}
              onChange={handleChange}
              error={!!errors.password}
              helperText={errors.password}
              required
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={() => setShowPassword(!showPassword)}>
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />
            <Button
              fullWidth
              type="submit"
              variant="contained"
              sx={{ mt: 2 }}
            >
              Sign Up
            </Button>
          </form>

          <Typography align="center" sx={{ mt: 2 }}>
            Already have an account? <Link to="/login">Login</Link>
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
