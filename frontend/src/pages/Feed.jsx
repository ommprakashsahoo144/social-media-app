import React, { useEffect, useState } from "react";
import { Box, Typography, Card, CardContent, CardMedia, Button, TextField } from "@mui/material";
import NavBar from "../components/NavBar";
import axios from "../api/axiosConfig";

export default function Feed() {
  const [posts, setPosts] = useState([]);
  const [commentText, setCommentText] = useState({});

  useEffect(() => { fetchFeed(); }, []);
  const fetchFeed = async () => { const res = await axios.get("/posts/feed"); setPosts(res.data); };

  const like = async (postId) => { await axios.put(`/posts/${postId}/like`); fetchFeed(); };
  const comment = async (postId) => { await axios.post(`/posts/${postId}/comment`, { text: commentText[postId] || "" }); setCommentText(p => ({ ...p, [postId]: "" })); fetchFeed(); };

  return (
    <>
      <NavBar />
      <Box p={3}>
        <Typography variant="h4">Feed</Typography>
        <Box sx={{ mt: 2 }}>
          {posts.map(p => (
            <Card key={p._id} sx={{ mb: 2 }}>
              {p.mediaUrl && <CardMedia component="img" height="300" image={p.mediaUrl} alt="media" />}
              <CardContent>
                <Typography variant="subtitle1">{p.author.username}</Typography>
                <Typography variant="body2">{p.caption}</Typography>
                <Typography variant="caption">{new Date(p.createdAt).toLocaleString()}</Typography>
                <Box sx={{ mt: 1 }}>
                  <Button onClick={() => like(p._id)} variant="contained" sx={{ mr: 1 }}>{p.likes?.length || 0} Like</Button>
                  <TextField size="small" placeholder="Write a comment" value={commentText[p._id] || ""} onChange={(e) => setCommentText(prev => ({ ...prev, [p._id]: e.target.value }))} sx={{ mr: 1 }} />
                  <Button variant="outlined" onClick={() => comment(p._id)}>Comment</Button>
                </Box>

                <Box sx={{ mt: 2 }}>
                  {p.comments?.map(c => (
                    <Box key={c._id} sx={{ mb: 1 }}>
                      <Typography variant="subtitle2">{c.author?.username || "User"}</Typography>
                      <Typography variant="body2">{c.text}</Typography>
                    </Box>
                  ))}
                </Box>
              </CardContent>
            </Card>
          ))}
        </Box>
      </Box>
    </>
  );
}
