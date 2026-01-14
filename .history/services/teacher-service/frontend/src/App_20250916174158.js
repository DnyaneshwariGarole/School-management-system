import { Breadcrumbs, Link } from "@mui/material";

<Box
  sx={{
    padding: "12px 20px",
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
  {/* Left part: arrow + heading + breadcrumb */}
  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
    <IconButton
      edge="start"
      color="inherit"
      onClick={() => (window.location.href = "http://localhost:3004/")}
    >
      <ArrowBackIcon />
    </IconButton>

    <Box>
      <Typography variant="h6">Teacher Dashboard</Typography>
      {/* Breadcrumb path */}
      <Breadcrumbs
        separator=">"
        aria-label="breadcrumb"
        sx={{ color: "#fff", fontSize: "14px" }}
      >
        <Link href="/" underline="hover" color="inherit">
          Dashboard
        </Link>
        <Link href="/teachers" underline="hover" color="inherit">
          Teacher Management
        </Link>
        <Typography color="inherit">Teacher Profile</Typography>
      </Breadcrumbs>
    </Box>
  </Box>

  {/* Right part: Profile */}
  <IconButton onClick={handleClick} sx={{ color: "#fff", mr: 4 }}>
    <AccountCircleIcon fontSize="large" />
  </IconButton>
</Box>
