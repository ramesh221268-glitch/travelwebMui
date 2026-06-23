import FlightTakeoff  from '@mui/icons-material/FlightTakeoff'
import { Avatar, Badge, Box, Container, IconButton, Stack, Typography } from '@mui/material'
import React from 'react'
import forest from "../assets/forest.png"
import MailIcon from '@mui/icons-material/Mail';
import NotificationsIcon from '@mui/icons-material/Notifications';

export default function TopMenu() {
  return (
    <Stack direction="row" sx={{justifyContent:"space-between"}}>
    <Typography variant="h5">

        Globletrip <FlightTakeoff/>
       </Typography>
       <Box sx={{display:"flex", gap:"8px"}}>
            <IconButton aria-label="show 4 unread messages">
             <Badge badgeContent={2} color="primary">
             <MailIcon/>
            </Badge>
            </IconButton>  
            <IconButton aria-label="show 4 unread messages">
             <Badge badgeContent={4} color="info">
            <NotificationsIcon/>
             </Badge>
            </IconButton>   
              <Avatar src={forest} sizes='12'/>
        </Box>
        
    </Stack>
  )
}
