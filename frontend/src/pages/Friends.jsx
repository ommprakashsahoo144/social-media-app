import React, { useEffect, useState } from "react";
import { Box, Typography, List, ListItem, Avatar, Button, TextField } from "@mui/material";
import NavBar from "../components/NavBar";
import axios from "../api/axiosConfig";

export default function Friends() {
  const [me, setMe] = useState({ friends: [], friendRequests: [] });
  const [users, setUsers] = useState([]);
  const [q, setQ] = useState("");

  useEffect(() => { fetchMine(); fetchUsers(); }, []);

  const fetchMine = async () => {
    const res = await axios.get("/friends/me");
    setMe(res.data);
  };

  const fetchUsers = async () => {
    const res = await axios.get("/users/all-users");
    setUsers(res.data.users || []);
  };

  const sendRequest = async (id) => { await axios.post(`/friends/request/${id}`); fetchMine(); };
  const respond = async (rid, action) => { await axios.post(`/friends/respond/${rid}`, { action }); fetchMine(); };

  const filtered = users.filter(u => u.username.toLowerCase().includes(q.toLowerCase()));

  return (
    <>
      <NavBar />
      <Box p={3}>
        <Typography variant="h4">Friends</Typography>

        <Box sx={{ mt: 2 }}>
          <Typography variant="h6">Pending Requests</Typography>
          <List>
            {me.friendRequests?.map(r => (
              <ListItem key={r._id} secondaryAction={
                <>
                  <Button variant="contained" onClick={() => respond(r._id, "accept")}>Accept</Button>
                  <Button variant="outlined" color="error" sx={{ ml: 1 }} onClick={() => respond(r._1d, "reject")}>Reject</Button>
                </>
              }>
                <Avatar src={r.from?.profilePicture} />
                <Typography sx={{ ml: 2 }}>{r.from?.username}</Typography>
              </ListItem>
            ))}
          </List>
        </Box>

        <Box sx={{ mt: 3 }}>
          <Typography variant="h6">Your Friends</Typography>
          <List>
            {me.friends?.map(f => (
              <ListItem key={f._id}>
                <Avatar src={f.profilePicture} />
                <Typography sx={{ ml: 2 }}>{f.username}</Typography>
              </ListItem>
            ))}
          </List>
        </Box>

        <Box sx={{ mt: 3 }}>
          <Typography variant="h6">Find users</Typography>
          <TextField fullWidth placeholder="Search users" value={q} onChange={(e) => setQ(e.target.value)} sx={{ mb: 2 }} />
          <List>
            {filtered.map(u => (
              <ListItem key={u._id} secondaryAction={<Button variant="contained" onClick={() => sendRequest(u._id)}>Send Request</Button>}>
                <Avatar src={u.profilePicture} />
                <Typography sx={{ ml: 2 }}>{u.username}</Typography>
              </ListItem>
            ))}
          </List>
        </Box>
      </Box>
    </>
  );
}
