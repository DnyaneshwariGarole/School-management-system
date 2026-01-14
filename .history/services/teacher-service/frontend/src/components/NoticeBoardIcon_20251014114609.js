import React, { useState } from "react";
import {
  Box,
  Tooltip,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Snackbar,
  Alert,
} from "@mui/material";
import NotificationsActiveIcon from "@mui/icons-material/NotificationsActive";

export default function NoticeBoardIcon() {
  const [openNotice, setOpenNotice] = useState(false);
  const [notice, setNotice] = useState("");
  const [snackbarOpen, setSnackbarOpen] = useState(false);

  const handleOpenNotice = () => setOpenNotice(true);
  const handleCloseNotice = () => {
    setOpenNotice(false);
    setNotice("");
  };

  const handleSaveNotice = async () => {
    if (!notice.trim()) return;
    try {
      const res = await fetch("http://localhost:5002/api/notices", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ noticeText: notice }),
      });
      if (!res.ok) throw new Error("Failed to save notice");
      setSnackbarOpen(true);
      setNotice("");
      setOpenNotice(false);
    } catch (err) {
      console.error("Error saving notice:", err);
    }
  };

  const handleSnackbarClose = (event, reason) => {
    if (reason === "clickaway") return;
    setSnackbarOpen(false);
  };

  return (
    <Box>
      <Tooltip title="Notice Board" arrow>
        <IconButton onClick={handleOpenNotice} sx={{ color: "#fff", mr: 3 }}>
          <NotificationsActiveIcon fontSize="large" />
        </IconButton>
      </Tooltip>

      {/* Notice Dialog */}
      <Dialog open={openNotice} onClose={handleCloseNotice} fullWidth maxWidth="xs" PaperProps={{ sx: { p: 3 } }}>
        <DialogTitle sx={{ textAlign: "center" }}>Notice Board</DialogTitle>
        <DialogContent>
          <Box sx={{ display: "flex", justifyContent: "center" }}>
            <TextField
              autoFocus
              label="Enter Notice"
              type="text"
              fullWidth
              variant="outlined"
              value={notice}
              onChange={(e) => setNotice(e.target.value)}
              sx={{
                width: 250,
                "& .MuiInputLabel-root": { transform: "translate(14px, 12px) scale(0.99)" },
                "& .MuiInputLabel-shrink": { transform: "translate(16px, -4px) scale(0.75)" },
                "& .MuiInputBase-root": { minHeight: 40 },
              }}
            />
          </Box>
        </DialogContent>
        <DialogActions sx={{ justifyContent: "center" }}>
          <Button onClick={handleCloseNotice} color="secondary">
            Cancel
          </Button>
          <Button onClick={handleSaveNotice} variant="contained" color="primary">
            Save
          </Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar */}
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={3000}
        onClose={handleSnackbarClose}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Alert onClose={handleSnackbarClose} severity="success" sx={{ width: "100%" }}>
          Notice saved successfully!
        </Alert>
      </Snackbar>
    </Box>
  );
}
