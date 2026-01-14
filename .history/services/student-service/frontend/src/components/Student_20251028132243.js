import React, { useState , useEffect} from "react";

import {
  Box,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  Toolbar,
  AppBar,
  IconButton,
  Menu,
  MenuItem,
  Divider,
  Tooltip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Grid,
  Snackbar,
  Alert,
  Breadcrumbs,
  Link,
  MenuItem as SelectMenuItem
} from "@mui/material";

import { useNavigate, Outlet, useLocation } from "react-router-dom";
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';

import DeleteIcon from '@mui/icons-material/Delete';


// Icons
import DashboardIcon from "@mui/icons-material/Dashboard";
import AssignmentIndIcon from "@mui/icons-material/AssignmentInd";
import EventAvailableIcon from "@mui/icons-material/EventAvailable";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import AdminPanelSettingsIcon from "@mui/icons-material/AdminPanelSettings";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import NotificationsIcon from "@mui/icons-material/Notifications";


// Swiper imports
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";


// API
import { saveAdmission } from "./api";

// Components
import User from "./User";
import UserAdmin from "./UserAdmin";

const drawerWidth = 200;

export default function Student() {
  const navigate = useNavigate();
  
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);

  const [openRegistration, setOpenRegistration] = useState(false);
  const [openAdmission, setOpenAdmission] = useState(false);
  const [userAdminOpen, setUserAdminOpen] = useState(false);
  const [noticeOpen, setNoticeOpen] = useState(false);
  const [snackbar, setSnackbar] = useState(false);

  

  const [registrationData, setRegistrationData] = useState({
    name: "",
    email: "",
    mobile: "+91",
    class: "",
  });

  const [registrationErrors] = useState({});

  const [admissionData, setAdmissionData] = useState({
    studentName: "",
    fatherName: "",
    motherName: "",
    permanentAddress: "",
    presentAddress: "",
    religion: "",
    ownMobile: "+91",
    homeMobile: "+91",
  });

  const [admissionErrors] = useState({});

  const students = [
    { name: "Mansi", rollNo: "22", class: "BE Computer", email: "mansi@gmail.com" },
    { name: "Patil", rollNo: "23", class: "BE Computer", email: "patil@gmail.com" },
    { name: "Achal", rollNo: "24", class: "BE IT", email: "achal@gmail.com" },
    { name: "Nikita", rollNo: "25", class: "BE Mechanical", email: "nikita@gmail.com" },
  ];
  const randomStudent = students[Math.floor(Math.random() * students.length)];

  const handleProfileClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => setAnchorEl(null);

  const handleRegistrationSubmit = (e) => {
    e.preventDefault();
    if (!registrationData.name || !registrationData.email || !registrationData.mobile) {
      alert("Please fill all fields");
      return;
    }
    setOpenRegistration(false);
    setOpenAdmission(true);
  };

  const handleAdmissionSubmit = async (e) => {
    e.preventDefault();
    if (!admissionData.studentName || !admissionData.fatherName || !admissionData.motherName) {
      alert("Please complete all fields");
      return;
    }

    try {
      const response = await saveAdmission(admissionData);
      console.log("Admission saved:", response.data);
      setOpenAdmission(false);
      setSnackbar(true);
    } catch (error) {
      console.error("Error saving admission:", error);
      alert("Failed to submit admission form. Please try again.");
    }
  };
 
  const menuItems = [
    { text: "Dashboard", icon: <DashboardIcon />, route: "/" },
    { text: "Master", icon: <AssignmentIndIcon />, route: "/student-master" },
    { text: "Attendance", icon: <EventAvailableIcon />, route: "/student-attendance" },
  ];

  const [servicesAnchorEl, setServicesAnchorEl] = useState(null);
  const openServicesMenu = Boolean(servicesAnchorEl);

  const services = [
    { text: "Class Service", url: "http://localhost:3001" },
    { text: "Teacher Service", url: "http://localhost:3002" },
    { text: "Exam Service", url: "http://localhost:3000" },
    { text: "Parent Service", url: "http://localhost:3005" },
     { text: "Transport Service", url: "http://localhost:3003" },
      { text: "Library Service", url: "http://localhost:3007" },

  ];


    useEffect(() => {
  const fetchNotices = async () => {
    try {
      const res = await fetch("http://localhost:5002/api/notices");
      if (!res.ok) throw new Error("Failed to fetch notices");
      const data = await res.json();
      console.log("Fetched notices:", data); 
      setNotices(data);
    } catch (err) {
      console.error(err);
    }
  };
  fetchNotices();
}, []);


// Notices state
const [notices, setNotices] = useState([]);
const [snackbarNotice, setSnackbarNotice] = useState({ open: false, message: "", severity: "success" });

  
const [newNotice, setNewNotice] = useState("");
const [addNoticeOpen, setAddNoticeOpen] = useState(false);

const location = useLocation();
const pathnames = location.pathname.split("/").filter((x) => x);


  return (
    <Box sx={{ display: "flex" }}>
      <AppBar position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}>
        <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
          {/*Title & Breadcrumbs */}
          <Box>
            <Typography variant="h5" noWrap>Student Dashboard</Typography>
            <Breadcrumbs aria-label="breadcrumb" >
              <Link
                underline="hover"
                color="inherit"
                onClick={() => navigate("/")}
                sx={{ cursor: "pointer" }}
              >
                Dashboard
              </Link>
              
              {pathnames.map((value, index) => {
                const last = index === pathnames.length - 1;
                const to = `/${pathnames.slice(0, index + 1).join(">")}`;
                return last ? (
                  <Typography color="text.primary" key={to}>
                    {value.replace(/>/g, " ").toLowerCase()}
                  </Typography>
                ) : (
                  <Link
                    underline="hover"
                    color="inherit"
                    onClick={() => navigate(to)}
                    key={to}
                    sx={{ cursor: "pointer" }}
                  >
                    {value.replace(/>/g, " ").toLowerCase()}
                  </Link>
                );
              })}
            </Breadcrumbs>
          </Box>

          {/* Icons */}
          <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
            {/* Noticeboard Icon */}
            <Tooltip title="Noticeboard">
              <IconButton color="inherit" onClick={() => setNoticeOpen(true)}>
                <NotificationsIcon />
              </IconButton>
            </Tooltip>

            {/* User Admin Icon */}
            <Tooltip title="User Administration">
              <IconButton color="inherit" onClick={() => setUserAdminOpen(true)}>
                <AdminPanelSettingsIcon />
              </IconButton>
            </Tooltip>

            {/* Student Registration Icon */}
            <Tooltip title="Student Registration">
              <IconButton color="inherit" onClick={() => setOpenRegistration(true)}>
                <PersonAddIcon />
              </IconButton>
            </Tooltip>

            {/* Profile Icon */}
            <Tooltip title="Profile">
              <IconButton color="inherit" onClick={handleProfileClick}>
                <AccountCircleIcon fontSize="large" />
              </IconButton>
            </Tooltip>
          </Box>

          {/* Profile Menu */}
          <Menu
            anchorEl={anchorEl}
            open={open}
            onClose={handleClose}
            PaperProps={{ sx: { width: 260, p: 1, borderRadius: 2 } }}
          >
            <Typography variant="h6" sx={{ px: 1, py: 1 }}>Profile</Typography>
            <Divider />
            <MenuItem>Name: {randomStudent.name}</MenuItem>
            <MenuItem>Roll No: {randomStudent.rollNo}</MenuItem>
            <MenuItem>Class: {randomStudent.class}</MenuItem>
            <MenuItem>Email: {randomStudent.email}</MenuItem>
          </Menu>
        </Toolbar>
      </AppBar>

      {/* Drawer */}
      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          [`& .MuiDrawer-paper`]: { width: drawerWidth, boxSizing: "border-box" },
        }}
      >
        <Toolbar />
        <Box sx={{ overflow: "auto" }}>
          <List>
            {menuItems.map((item, index) => (
              <ListItemButton
                key={index}
                onClick={() => {
                  if (item.url) window.open(item.url, "_blank");
                  else if (item.route) navigate(item.route);
                }}
              >
                <ListItemIcon>{item.icon}</ListItemIcon>
                <ListItemText primary={item.text} />
              </ListItemButton>
            ))}

            {/* Services Dropdown */}
            <ListItemButton onClick={(e) => setServicesAnchorEl(e.currentTarget)}>
              <ListItemIcon>
                <AssignmentIndIcon />
              </ListItemIcon>
              <ListItemText primary="Services" />
              <ArrowDropDownIcon />
            </ListItemButton>

            <Menu
              anchorEl={servicesAnchorEl}
              open={openServicesMenu}
              onClose={() => setServicesAnchorEl(null)}
            >
              {services.map((service, i) => (
                <MenuItem
                  key={i}
                  onClick={() => {
                    window.open(service.url, "_blank");
                    setServicesAnchorEl(null);
                  }}
                >
                  {service.text}
                </MenuItem>
              ))}
            </Menu>
          </List>
        </Box>
      </Drawer>

      {/* Main content */}
      <Box component="main" sx={{ flexGrow: 1, bgcolor: "background.default", p: 1 }}>
        <Toolbar />
        <Outlet />
      </Box>

      
{/*board using Swiper*/}
<Dialog
  open={noticeOpen}
  onClose={() => setNoticeOpen(false)}
  maxWidth="sm"
  fullWidth
>
  <DialogTitle>Noticeboard</DialogTitle>
  <DialogContent dividers>
  <Swiper
      pagination={{ clickable: true }}
      modules={[Pagination]}
      spaceBetween={20}
      slidesPerView={1}
    >
      {notices.map((notice, index) => (
  <SwiperSlide key={index}>
    <Box
      sx={{
        p: 2,
        borderRadius: 2,
        bgcolor: "background.paper",
        boxShadow: 1,
        minHeight: "80px",
        display: "flex",
        alignItems: "center",
         justifyContent: "space-between",
      }}
    >
      <Typography>{notice.notice_text}</Typography>
       <IconButton
        color="error"
        onClick={async () => {
          try {
            await fetch(`http://localhost:5002/api/notices/${notice.id}`,
               {
              method: "DELETE",
            });

            // remove from state so UI updates
            setNotices(prev => prev.filter(n => n.id !== notice.id));

            // show success snackbar
            setSnackbarNotice({ open: true, message: "Notice deleted successfully!", severity: "success" });
          } catch (err) {
            console.error("Delete failed", err);
            setSnackbarNotice({ open: true, message: "Failed to delete notice", severity: "error" });
          }
        }}
      >
        <DeleteIcon />
      </IconButton>
    </Box>
  </SwiperSlide>
))} 
      
    </Swiper>
  </DialogContent>
  <DialogActions>
    <Button onClick={() => setNoticeOpen(false)}>Close</Button>
    
  </DialogActions>
</Dialog>
<Snackbar
  open={snackbarNotice.open}
  autoHideDuration={3000}
  onClose={() => setSnackbarNotice(prev => ({ ...prev, open: false }))}
  anchorOrigin={{ vertical: "top", horizontal: "center" }}
>
  <Alert severity={snackbarNotice.severity} sx={{ width: '100%' }}>
    {snackbarNotice.message}
  </Alert>
</Snackbar>


      {/* User Admin Dialog */}
      <Dialog open={userAdminOpen} onClose={() => setUserAdminOpen(false)} maxWidth="lg" fullWidth>
        <DialogTitle>User Administration</DialogTitle>
        <DialogContent dividers>
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}><UserAdmin /></Grid>
            <Grid item xs={12} md={6}><User /></Grid>
          </Grid>
        </DialogContent>
      </Dialog>

      {/* Registration Form */}
      <Dialog
        open={openRegistration}
        onClose={() => setOpenRegistration(false)}
        maxWidth="xs"
        fullWidth
        PaperProps={{ sx: { width: "350px" } }}
      >
        <DialogTitle>Student Registration</DialogTitle>
        <DialogContent>
          <Box sx={{ display: "flex", justifyContent: "center", mt: 1 }}>
            <TextField
              label="Student Name"
              size="small"
              sx={{ width: "70%" }}
              margin="dense"
              value={registrationData.name}
              onChange={(e) => setRegistrationData({ ...registrationData, name: e.target.value })}
              error={!!registrationErrors.name}
            />
          </Box>
          <Box sx={{ display: "flex", justifyContent: "center", mt: 1 }}>
            <TextField
              label="Email"
              size="small"
              sx={{ width: "70%" }}
              margin="dense"
              value={registrationData.email}
              onChange={(e) => setRegistrationData({ ...registrationData, email: e.target.value })}
              error={!!registrationErrors.email}
            />
          </Box>
          <Box sx={{ display: "flex", justifyContent: "center", mt: 1 }}>
            <TextField
              label="Mobile No"
              size="small"
              sx={{ width: "70%" }}
              margin="dense"
              value={registrationData.mobile}
              onChange={(e) => setRegistrationData({ ...registrationData, mobile: e.target.value })}
              error={!!registrationErrors.mobile}
            />
          </Box>
          <Box sx={{ display: "flex", justifyContent: "center", mt: 1 }}>
            <TextField
              select
              label="Class"
              size="small"
              sx={{ width: "70%" }}
              value={registrationData.class}
              onChange={(e) => setRegistrationData({ ...registrationData, class: e.target.value })}
              error={!!registrationErrors.class}
            >
              <SelectMenuItem value="Class 10th">Class 10th</SelectMenuItem>
              <SelectMenuItem value="Class 12th">Class 12th</SelectMenuItem>
            </TextField>
          </Box>
        </DialogContent>
        <DialogActions sx={{ justifyContent: "center" }}>
          <Button variant="contained" size="small" onClick={handleRegistrationSubmit}>
            Submit
          </Button>
        </DialogActions>
      </Dialog>

      
      {/*Admission Form */}
      <Dialog
        open={openAdmission}
        onClose={() => setOpenAdmission(false)}
        maxWidth="xs"
        fullWidth
        PaperProps={{
          sx: { width: "90%" },
        }}
      >
        <DialogTitle>Admission Form</DialogTitle>
        <DialogContent>
          <Grid container spacing={2}>
            {/* Student Name */}
            <Grid item xs={12}>
              <Box sx={{ display: "flex", alignItems: "center", gap: -1 }}>
                <Typography sx={{ minWidth: 130 }}>Student Name:</Typography>
                <TextField
                  label="Student Name"
                  size="small"
                  sx={{ width: 250,
    "& .MuiInputLabel-root": { transform: "translate(14px, 12px) scale(0.99)" },
    "& .MuiInputLabel-shrink": { transform: "translate(16px, -4px) scale(0.75)" },  
    
    "& .MuiInputBase-root": { minHeight: 40 }
  }} 



                  value={admissionData.studentName}
                  onChange={(e) =>
                    setAdmissionData({ ...admissionData, studentName: e.target.value })
                  }
                  error={!!admissionErrors.studentName}
                  helperText={admissionErrors.studentName}
                />
              </Box>
            </Grid>

            {/* Father */}
            <Grid item xs={12}>
              <Box sx={{ display: "flex", alignItems: "center", gap: -1 }}>
                <Typography sx={{ minWidth: 130 }}>Father's Name:</Typography>
                <TextField
                  label="Father's Name"
                  size="small"
                  fullWidth
                  value={admissionData.fatherName}
                  onChange={(e) =>
                    setAdmissionData({ ...admissionData, fatherName: e.target.value })
                  }
                />
              </Box>
            </Grid>

            {/* Mother */}
            <Grid item xs={12}>
              <Box sx={{ display: "flex", alignItems: "center", gap: -1 }}>
                <Typography sx={{ minWidth: 130 }}>Mother's Name:</Typography>
                <TextField
                  label="Mother's Name"
                  size="small"
                  fullWidth
                  value={admissionData.motherName}
                  onChange={(e) =>
                    setAdmissionData({ ...admissionData, motherName: e.target.value })
                  }
                />
              </Box>
            </Grid>

            {/* Permanent Address */}
            <Grid item xs={12}>
              <Box sx={{ display: "flex", alignItems: "center", gap: -1 }}>
                <Typography sx={{ minWidth: 140 }}>Permanent Address:</Typography>
                <TextField
                  label="Permanent Address"
                  size="small"
                  fullWidth
                  value={admissionData.permanentAddress}
                  onChange={(e) =>
                    setAdmissionData({ ...admissionData, permanentAddress: e.target.value })
                  }
                />
              </Box>
            </Grid>

            {/* Present Address */}
            <Grid item xs={12}>
              <Box sx={{ display: "flex", alignItems: "center", gap: -1 }}>
                <Typography sx={{ minWidth: 130 }}>Present Address:</Typography>
                <TextField
                  label="Present Address"
                  size="small"
                  fullWidth
                  value={admissionData.presentAddress}
                  onChange={(e) =>
                    setAdmissionData({ ...admissionData, presentAddress: e.target.value })
                  }
                />
              </Box>
            </Grid>

            {/* Gender */}
            <Grid item xs={12}>
              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: "100px 1fr",
                  columnGap: 3,
                  alignItems: "center",
                  width: "100%",
                }}
              >
                <Typography sx={{ minWidth: 130 }}>Gender:</Typography>
                <TextField
                  select
                  label="Select Gender"
                  size="small"
                  sx={{ flexGrow: 1, maxWidth: 250 }}
                  value={admissionData.gender || ""}
                  onChange={(e) =>
                    setAdmissionData({ ...admissionData, gender: e.target.value })
                  }
                >
                  <MenuItem value="Male">Male</MenuItem>
                  <MenuItem value="Female">Female</MenuItem>
                  <MenuItem value="Other">Other</MenuItem>
                </TextField>
              </Box>
            </Grid>

            {/* Religion */}
            <Grid item xs={12}>
              <Box sx={{ display: "flex", alignItems: "center", gap: -2 }}>
                <Typography sx={{ minWidth: 100 }}>Religion:</Typography>
                <TextField
                  select
                  label="Select Religion"
                  size="small"
                  sx={{ flexGrow: 1 }}
                  value={admissionData.religion || ""}
                  onChange={(e) =>
                    setAdmissionData({ ...admissionData, religion: e.target.value })
                  }
                >
                  <MenuItem value="Hindu">Hindu</MenuItem>
                  <MenuItem value="Muslim">Muslim</MenuItem>
                  <MenuItem value="Christian">Christian</MenuItem>
                  <MenuItem value="Buddhist">Buddhist</MenuItem>
                  <MenuItem value="Other">Other</MenuItem>
                </TextField>
              </Box>
            </Grid>

            {/* Last Year % */}
            <Grid item xs={12}>
              <Box sx={{ display: "flex", alignItems: "center", gap: -1 }}>
                <Typography sx={{ minWidth: 130 }}>Last Year %:</Typography>
                <TextField
                  size="small"
                  sx={{ width: "220%" }}
                  label="Last Year %"
                  value={admissionData.lastYearPercentage || ""}
                  onChange={(e) =>
                    setAdmissionData({ ...admissionData, lastYearPercentage: e.target.value })
                  }
                  placeholder="Enter percentage"
                />
              </Box>
            </Grid>

            {/* Mobile */}
            <Grid item xs={12}>
              <Box sx={{ display: "flex", alignItems: "center", gap: -1 }}>
                <Typography sx={{ minWidth: 130 }}>Mobile No:</Typography>
                <TextField
                  label="Mobile Number"
                  size="small"
                  fullWidth
                  value={admissionData.ownMobile}
                  onChange={(e) =>
                    setAdmissionData({ ...admissionData, ownMobile: e.target.value })
                  }
                />
              </Box>
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions sx={{ justifyContent: "center" }}>
          <Button variant="contained" size="small" onClick={handleAdmissionSubmit}>
            Submit
          </Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar */}
      <Snackbar
        open={snackbar}
        autoHideDuration={3000}
        onClose={() => setSnackbar(false)}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert severity="success">Admission Form submitted successfully!</Alert>
      </Snackbar>
    
 
      <Snackbar
        open={snackbar}
        autoHideDuration={3000}
        onClose={() => setSnackbar(false)}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert severity="success">Admission Form submitted successfully!</Alert>
      </Snackbar>
    </Box>

  );
}
