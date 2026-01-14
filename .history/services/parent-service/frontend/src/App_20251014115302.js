import Messaging from "./Components/Messaging";  // ✅ add this import

// ...

<AppBar position="fixed" sx={{ zIndex: 1201, backgroundColor: "#1976d2" }}>
  <Toolbar sx={{ justifyContent: "space-between" }}>
    <Typography variant="h5" noWrap component="div">
      Parent Dashboard
    </Typography>

    <Box>
      <Tooltip title="Dashboard">
        <IconButton onClick={() => handleIconClick("dashboard")}>
          <DashboardIcon />
        </IconButton>
      </Tooltip>

      <Tooltip title="Child Performance">
        <IconButton onClick={() => handleIconClick("performance")}>
          <People />
        </IconButton>
      </Tooltip>

      <Tooltip title="Fee Payment">
        <IconButton onClick={() => handleIconClick("fees")}>
          <AccountBalanceWallet />
        </IconButton>
      </Tooltip>

      {/* ✅ Chat is now a separate component */}
      <Messaging />
    </Box>
  </Toolbar>
</AppBar>
