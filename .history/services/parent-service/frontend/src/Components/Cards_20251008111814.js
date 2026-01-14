// src/Components/ParentCard.js
import React from "react";
import { Card, CardContent, Typography, Avatar, Stack } from "@mui/material";
import PersonIcon from "@mui/icons-material/Person";

const ParentCard = ({ name, email, phone }) => {
  return (
    <Card sx={{ minWidth: 250, borderRadius: 3, boxShadow: 3 }}>
      <CardContent>
        <Stack direction="row" spacing={2} alignItems="center">
          <Avatar sx={{ bgcolor: "#2196f3" }}>
            <PersonIcon />
          </Avatar>
          <Typography variant="h6">{name}</Typography>
        </Stack>
        <Typography variant="body2" color="text.secondary" mt={1}>
          Email: {email}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Phone: {phone}
        </Typography>
      </CardContent>
    </Card>
  );
};

export default ParentCard;
