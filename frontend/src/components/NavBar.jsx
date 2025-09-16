import { AppBar, Toolbar, IconButton, Button, Box } from "@mui/material";
import { Home, People, AddBox, Message, DynamicFeed } from "@mui/icons-material";
import { useDispatch } from "react-redux";
import { logout } from "../redux/authSlice";
import { useNavigate } from "react-router-dom";

export default function NavBar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <AppBar position="static" sx={{ bgcolor: "primary.main" }}>
      <Toolbar>
        <IconButton color="inherit" onClick={() => navigate("/home")}><Home /></IconButton>
        <IconButton color="inherit" onClick={() => navigate("/friends")}><People /></IconButton>
        <IconButton color="inherit" onClick={() => navigate("/create")}><AddBox /></IconButton>
        <IconButton color="inherit" onClick={() => navigate("/feed")}><DynamicFeed /></IconButton>
        <IconButton color="inherit" onClick={() => navigate("/messages")}><Message /></IconButton>
        <Box sx={{ flexGrow: 1 }} />
        <Button color="inherit" onClick={handleLogout}>Logout</Button>
      </Toolbar>
    </AppBar>
  );
}
