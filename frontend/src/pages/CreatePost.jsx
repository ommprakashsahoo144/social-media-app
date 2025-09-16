import React, { useState } from "react";
import { Box, TextField, Button, Typography } from "@mui/material";
import NavBar from "../components/NavBar";
import axios from "../api/axiosConfig";

export default function CreatePost() {
  const [caption, setCaption] = useState("");
  const [mediaUrl, setMediaUrl] = useState("");

  const handleSubmit = async () => {
    if (!caption && !mediaUrl) return alert("Add caption or media URL");
    await axios.post("/posts", { caption, mediaUrl, mediaType: mediaUrl ? "image" : "none" });
    setCaption(""); setMediaUrl("");
    alert("Posted");
  };

  return (
    <>
      <NavBar />
      <Box p={3}>
        <Typography variant="h4">Create Post</Typography>
        <TextField fullWidth label="Caption" value={caption} onChange={(e) => setCaption(e.target.value)} sx={{ mt: 2 }} />
        <TextField fullWidth label="Media URL (image/video)" value={mediaUrl} onChange={(e) => setMediaUrl(e.target.value)} sx={{ mt: 2 }} />
        <Button variant="contained" sx={{ mt: 2 }} onClick={handleSubmit}>Post</Button>
      </Box>
    </>
  );
}
