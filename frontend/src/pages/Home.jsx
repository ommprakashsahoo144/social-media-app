import { Box, Typography, Button, Paper } from "@mui/material";
import NavBar from "../components/NavBar";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();
  return (
    <Box sx={{ minHeight: "100vh", background: "linear-gradient(to right, #6a11cb, #2575fc)", display: "flex", flexDirection: "column" }}>
      <NavBar />
      <Box sx={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", p: 4 }}>
        <Paper elevation={6} sx={{ p: 5, borderRadius: 3, maxWidth: 700, textAlign: "center" }}>
          <Typography variant="h4" sx={{ fontWeight: "bold", mb: 2 }}>Welcome to Mini Chatting App 🎉</Typography>
          <Typography variant="body1" sx={{ mb: 3 }}>You can find friends, create posts, like/comment/share, and chat live with accepted friends.</Typography>
          <Button variant="contained" sx={{ mr: 2 }} onClick={() => navigate("/feed")}>Go to Feed</Button>
          <Button variant="outlined" onClick={() => navigate("/friends")}>Friends</Button>
        </Paper>
      </Box>
    </Box>
  );
}
