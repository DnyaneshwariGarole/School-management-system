// src/App.js
import React from "react";
import { ThemeProvider, createTheme, CssBaseline, Container, Typography } from "@mui/material";
import Dashboard from "./Components/Dashboard";
import ParentCard from "./Components/ParentCard";

const theme = createTheme();

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Container sx={{ mt: 4 }}>
        <Typography variant="h4" gutterBottom>
          Parent Dashboard
        </Typography>
        
        {/* Dashboard cards */}
        <Dashboard />

        {/* Example ParentCard */}
        <Typography variant="h5" sx={{ mt: 5, mb: 2 }}>
          Parent Info
        </Typography>
        <ParentCard name="John Doe" email="john@example.com" phone="+91 9876543210" />
      </Container>
    </ThemeProvider>
  );
}

export default App;
