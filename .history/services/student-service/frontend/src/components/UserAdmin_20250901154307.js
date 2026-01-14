import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  TableContainer,
  Paper,
  IconButton,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Stack,
} from "@mui/material";
import VisibilityIcon from "@mui/icons-material/Visibility";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

export default function UserAdmin() {
  const [users, setUsers] = useState([]);
  const [editId, setEditId] = useState(null);
  const [editData, setEditData] = useState({ name: "", role: "Admin" });
  const [viewUser, setViewUser] = useState(null);

  // Fetch users
  const fetchUsers = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/users");
      setUsers(res.data);
    } catch (err) {
      console.error("Error fetching users:", err);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Start editing
  const handleEdit = (user) => {
    setEditId(user.id);
    setEditData({ name: user.name, role: user.role, id: user.id });
  };

  // Save (add or update)
  const handleSave = async () => {
    try {
      if (editId === 0) {
        const res = await axios.post("http://localhost:5000/api/users", {
          name: editData.name,
          role: editData.role,
        });
        setUsers([...users.filter((u) => u.id !== 0), res.data]);
      } else {
        const res = await axios.put(`http://localhost:5000/api/users/${editId}`, {
          id: editData.id,
          name: editData.name,
          role: editData.role,
        });
        setUsers(users.map((u) => (u.id === editId ? res.data : u)));
      }
      setEditId(null);
      setEditData({ name: "", role: "Admin", id: null });
    } catch (err) {
      console.error("Error saving user:", err);
    }
  };

  // Cancel editing
  const handleCancel = () => {
    if (editId === 0) {
      setUsers(users.filter((u) => u.id !== 0));
    }
    setEditId(null);
  };

  // Delete user
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      try {
        await axios.delete(`http://localhost:5000/api/users/${id}`);
        setUsers(users.filter((u) => u.id !== id));
      } catch (err) {
        console.error("Error deleting user:", err);
      }
    }
  };

  // Add new admin
  const handleAddAdmin = () => {
    const newAdmin = { id: 0, name: "", role: "Admin" };
    setUsers([...users, newAdmin]);
    setEditId(0);
    setEditData({ name: "", role: "Admin" });
  };

  
  const handleView = async (user) => {
    try {
      // Extra details fetch from backend
      const res = await axios.get(`http://localhost:5000/api/users/${user.id}`);
      setViewUser(res.data); // API madhun data
    } catch (err) {
      console.error("Error fetching user details:", err);
    }
  };

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        p: 3,
        bgcolor: "#f5f5f5",
      }}
    >
      <Card sx={{ minWidth: 360, maxWidth: 500, p: 2 }}>
        <CardContent>
          <Typography
            variant="h5"
            sx={{ mb: 2, fontWeight: "bold", textAlign: "center" }}
          >
            Admin Users
          </Typography>

          <Box sx={{ mb: 2, textAlign: "left" }}>
            <Button
              variant="contained"
              color="primary"
              onClick={handleAddAdmin}
            >
              Add Admin
            </Button>
          </Box>

          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow sx={{ backgroundColor: "primary.light" }}>
                  <TableCell>ID</TableCell>
                  <TableCell>Name</TableCell>
                  <TableCell>Role</TableCell>
                  <TableCell align="center">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {users.map((u) => (
                  <TableRow
                    key={u.id || "new"}
                    sx={{ "&:hover": { backgroundColor: "action.hover" } }}
                  >
                    <TableCell>{u.id === 0 ? "New" : u.id}</TableCell>

                    <TableCell>
                      {editId === u.id ? (
                        <TextField
                          value={editData.name}
                          onChange={(e) =>
                            setEditData({ ...editData, name: e.target.value })
                          }
                          size="small"
                        />
                      ) : (
                        u.name
                      )}
                    </TableCell>

                    <TableCell>
                      {editId === u.id ? (
                        <TextField
                          value={editData.role}
                          onChange={(e) =>
                            setEditData({ ...editData, role: e.target.value })
                          }
                          size="small"
                        />
                      ) : (
                        u.role
                      )}
                    </TableCell>

                    {/* Actions column */}
                    <TableCell align="center">
                      <Stack direction="row" spacing={1} justifyContent="center">
                        {editId === u.id ? (
                          <>
                            <Button
                              size="small"
                              color="success"
                              onClick={handleSave}
                            >
                              Save
                            </Button>
                            <Button
                              size="small"
                              color="inherit"
                              onClick={handleCancel}
                            >
                              Cancel
                            </Button>
                          </>
                        ) : (
                          <>
                            <IconButton
                              color="secondary"
                              onClick={() => handleView(u)}
                            >
                              <VisibilityIcon />
                            </IconButton>
                            <IconButton
                              color="primary"
                              onClick={() => handleEdit(u)}
                            >
                              <EditIcon />
                            </IconButton>
                            <IconButton
                              color="error"
                              onClick={() => handleDelete(u.id)}
                            >
                              <DeleteIcon />
                            </IconButton>
                          </>
                        )}
                      </Stack>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>

      {/* View User Dialog */}
      <Dialog open={!!viewUser} onClose={() => setViewUser(null)}>
        <DialogTitle>User Details</DialogTitle>
        <DialogContent dividers>
          {viewUser && (
            <>
              <Typography>ID: {viewUser.id}</Typography>
              <Typography>Name: {viewUser.name}</Typography>
              <Typography>Role: {viewUser.role}</Typography>
              <Typography>Email: {viewUser.email || "N/A"}</Typography>
              <Typography>Phone: {viewUser.phone || "N/A"}</Typography>
              <Typography>Address: {viewUser.address || "N/A"}</Typography>
              <Typography>Created At: {viewUser.createdAt || "N/A"}</Typography>
            </>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setViewUser(null)} color="primary">
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
