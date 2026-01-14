import React from "react";
import { useLocation, Link as RouterLink } from "react-router-dom";
import { Box, Breadcrumbs, Typography, IconButton } from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ChatIconSection from "./ChatIconSection";
import NoticeBoardIcon from "./NoticeBoardIcon";

export default function TopBar() {
  const location = useLocation();
  const pathnames = location.pathname.split("/").filter((x) => x);

  return (
    <Box
      sx={{
        padding: "12px 16px",
        backgroundColor: "#1976d2",
        color: "#fff",
        fontSize: "22px",
        fontWeight: "bold",
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        zIndex: 1201,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      {/* Breadcrumbs */}
      <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
        <IconButton
          edge="start"
          color="inherit"
          onClick={() => (window.location.href = "http://localhost:3004/")}
        >
          <ArrowBackIcon />
        </IconButton>

        <Breadcrumbs separator="/" aria-label="breadcrumb" sx={{ color: "#fff", fontSize: 20 }}>
          <RouterLink to="/" style={{ color: "#fff", textDecoration: "none" }}>
            Teacher Dashboard
          </RouterLink>
          {pathnames.map((name, index) => {
            const routeTo = `/${pathnames.slice(0, index + 1).join("/")}`;
            const isLast = index === pathnames.length - 1;
            const displayName = name
              .replace("-", " ")
              .replace(/\b\w/g, (l) => l.toUpperCase());
            return isLast ? (
              <Typography key={name} color="inherit">
                {displayName}
              </Typography>
            ) : (
              <RouterLink
                key={name}
                to={routeTo}
                style={{ color: "#fff", textDecoration: "none" }}
              >
                {displayName}
              </RouterLink>
            );
          })}
        </Breadcrumbs>
      </Box>

      {/* Icons */}
      <Box sx={{ display: "flex", alignItems: "center" }}>
        <ChatIconSection />
        <NoticeBoardIcon />
      </Box>
    </Box>
  );
}
