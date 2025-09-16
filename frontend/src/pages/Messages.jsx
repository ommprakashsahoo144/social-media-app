import React, { useEffect, useState, useRef } from "react";
import { Box, Typography, List, ListItem, Avatar, Button, TextField } from "@mui/material";
import NavBar from "../components/NavBar";
import { io } from "socket.io-client";
import axios from "../api/axiosConfig";

export default function Messages() {
  const [me, setMe] = useState({ friends: [] });
  const [selected, setSelected] = useState(null);
  const [conv, setConv] = useState([]);
  const [text, setText] = useState("");
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "null");
  const socketRef = useRef(null);

  useEffect(() => {
    fetchMine();
    if (token) {
      socketRef.current = io("http://localhost:5000", { auth: { token } });
      socketRef.current.on("receiveMessage", (m) => {
        // if current conversation, append
        if (selected && (m.from === selected._id || m.to === selected._id)) setConv(prev => [...prev, m]);
      });
    }
    return () => {
      if (socketRef.current) socketRef.current.disconnect();
    };
  }, [selected]);

  const fetchMine = async () => {
    const res = await axios.get("/friends/me");
    setMe(res.data);
  };

  const openChat = async (friend) => {
    setSelected(friend);
    const res = await axios.get(`/chat/conv/${friend._id}`);
    setConv(res.data);
  };

  const send = () => {
    if (!text || !selected) return;
    socketRef.current.emit("sendMessage", { to: selected._id, text });
    setConv(prev => [...prev, { from: user.id || user.id, to: selected._id, text, createdAt: new Date() }]);
    setText("");
  };

  return (
    <>
      <NavBar />
      <Box p={3} sx={{ display: "flex", gap: 2 }}>
        <Box sx={{ width: 300 }}>
          <Typography variant="h6">Friends</Typography>
          <List>
            {me.friends?.map(f => (
              <ListItem key={f._id} button onClick={() => openChat(f)} sx={{ cursor: "pointer" }}>
                <Avatar src={f.profilePicture} />
                <Typography sx={{ ml: 2 }}>{f.username}</Typography>
              </ListItem>
            ))}
          </List>
        </Box>

        <Box sx={{ flex: 1 }}>
          <Typography variant="h6">Chat with {selected ? selected.username : "..."}</Typography>
          <Box sx={{ height: 400, overflowY: "auto", border: "1px solid #ccc", p: 2 }}>
            {conv.map((m, i) => (
              <Box key={i} sx={{ textAlign: m.from === (user?.id || user?._id) ? "right" : "left", mb: 1 }}>
                <Typography variant="body2">{m.text}</Typography>
                <Typography variant="caption">{new Date(m.createdAt).toLocaleTimeString()}</Typography>
              </Box>
            ))}
          </Box>

          <Box sx={{ display: "flex", mt: 1 }}>
            <TextField fullWidth value={text} onChange={(e) => setText(e.target.value)} />
            <Button onClick={send} sx={{ ml: 1 }}>Send</Button>
          </Box>
        </Box>
      </Box>
    </>
  );
}
