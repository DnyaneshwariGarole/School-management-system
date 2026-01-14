import React from "react";
import { Typography, List, ListItem, ListItemText} from "@mui/material";

const Route = () => (
  <>
    <Typography variant="body1" sx={{ mb: 0.2 }}>
      <h3>Currently Running Routes and Their Vehicles</h3>
    </Typography>
    <List>
      <ListItem>
        <ListItemText
          primary="Route 1 - Bus MH28AB1234"
          secondary="Stops: A &rarr; B &rarr; C &rarr; D"

        />
      </ListItem>

      <ListItem>
        <ListItemText
          primary="Route 2 - Bus MH28CD5678"
          secondary="Stops: E &rarr; F &rarr; G &rarr; "
        />
      </ListItem>

      <ListItem>
        <ListItemText
          primary="Route 3 - Van MH28EF4321"
          secondary="Stops: H &rarr; I &rarr; J"
        />
      </ListItem>

      <ListItem>
        <ListItemText
          primary="Route 4 - Mini Bus MH28GH8765"
          secondary="Stops: K &rarr; L  &rarr; M &rarr; N &rarr; "
        />
      </ListItem>

      <ListItem>
        <ListItemText
          primary="Route 5 - Bus MH28JK1357"
          secondary="Stops:  O &rarr; P &rarr;  Q &rarr; R"
        />
      </ListItem>

      <ListItem>
        <ListItemText
          primary="Route 6 - Van MH28LM2468"
          secondary="Stops: S &rarr; T &rarr; "
        />
      </ListItem>

      <ListItem>
        <ListItemText
          primary="Route 7 - Bus MH28NP9753"
          secondary="Stops: U &rarr; V &rarr; W &rarr; X &rarr; Y &rarr; Z &rarr;"
        />
      </ListItem>
    </List>
  </>
);

export default Route;
