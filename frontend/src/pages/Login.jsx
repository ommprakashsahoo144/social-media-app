import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Container, Box, TextField, Typography, IconButton, InputAdornment, Button, Alert } from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import axios from "../api/axiosConfig";
import { useDispatch } from "react-redux";
import { loginSuccess } from "../redux/authSlice";

const blockEmoji = (value) =>
  value.replace(/[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu, "");

const sanitizeEmailInput = (value) =>
  value.replace(/[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu, "").replace(/[^a-zA-Z0-9@.]/g, "");

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [bgColor, setBgColor] = useState("linear-gradient(to right, #6a11cb, #2575fc)");
  const [serverError, setServerError] = useState("");
  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    const colors = ["linear-gradient(to right, #6a11cb, #2575fc)", "linear-gradient(to right, #ff512f, #dd2476)", "linear-gradient(to right, #00b09b, #96c93d)", "linear-gradient(to right, #fc4a1a, #f7b733)"];
    let i = 0;
    const interval = setInterval(() => { setBgColor(colors[i % colors.length]); i++; }, 4000);
    return () => clearInterval(interval);
  }, []);

  const emailRegex = /^[\w.-]+@([\w-]+\.)+[A-Za-z]{2,4}$/;
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*]).{8,}$/;

  const validate = () => {
    const errs = {};
    if (!emailRegex.test(form.email)) errs.email = "Enter a valid email";
    if (!passwordRegex.test(form.password)) errs.password = "Password must be 8+ chars, include uppercase, lowercase, number & special char";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleChange = (e) => {
    let value = e.target.value;
    if (e.target.name === "email") value = sanitizeEmailInput(value);
    else value = blockEmoji(value);
    setForm({ ...form, [e.target.name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    try {
      setServerError("");
      const res = await axios.post("/auth/login", form);
      // dispatch and localStorage handled in slice; use action payload shape { user, token }
      dispatch(loginSuccess({ user: res.data.user, token: res.data.token }));
      navigate("/home");
    } catch (err) {
      console.error("Login error:", err);
      setServerError(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <Box sx={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: bgColor, transition: "background 1s ease" }}>
      <Container maxWidth="xs">
        <Box sx={{ p: 4, bgcolor: "white", borderRadius: 3, boxShadow: 4 }}>
          <Typography variant="h4" align="center" gutterBottom>Login</Typography>
          {serverError && <Alert severity="error" sx={{ mb: 2 }}>{serverError}</Alert>}
          <form onSubmit={handleSubmit}>
            <TextField fullWidth margin="normal" label="Email" name="email" type="email" value={form.email} onChange={handleChange} error={!!errors.email} helperText={errors.email} required autoComplete="email" />
            <TextField fullWidth margin="normal" label="Password" name="password" type={showPassword ? "text" : "password"} value={form.password} onChange={handleChange} error={!!errors.password} helperText={errors.password} required autoComplete="current-password" InputProps={{ endAdornment: (<InputAdornment position="end"><IconButton onClick={() => setShowPassword(!showPassword)} edge="end">{showPassword ? <VisibilityOff /> : <Visibility />}</IconButton></InputAdornment>) }} />
            <Button fullWidth type="submit" variant="contained" sx={{ mt: 2 }}>Login</Button>
          </form>
          <Typography align="center" sx={{ mt: 2 }}>Don’t have an account? <Link to="/signup">Create one</Link></Typography>
        </Box>
      </Container>
    </Box>
  );
}
