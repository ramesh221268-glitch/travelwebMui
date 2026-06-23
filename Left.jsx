import { ListItemButton, ListItemIcon, ListItemText } from '@mui/material'
import Box  from '@mui/material/Box'
import React from 'react'
import { AccessAlarm, Accessibility, AirplanemodeActive, Explore, Info, ListOutlined, LocalActivity, Place } from '@mui/icons-material';

export default function Left() {
  return (
    <Box sx={{flex:1, padding:"10px"}}>
        <ListItemButton>
            <ListItemIcon>
                <AirplanemodeActive/>
            </ListItemIcon>
                <ListItemText primary="Plan Your Trip"/>
            </ListItemButton>
        
         <ListItemButton>
            <ListItemIcon>
                <ListOutlined/>
            </ListItemIcon>
                <ListItemText primary="Things to DO"/>
            </ListItemButton>

         <ListItemButton>
            <ListItemIcon>
                <Explore/>
            </ListItemIcon>
                <ListItemText primary="Explore"/>
            
        </ListItemButton>

         <ListItemButton>
            <ListItemIcon> 
               <Accessibility/> 
             </ListItemIcon>              
              <ListItemText primary="Facts"/>
        </ListItemButton>

         <ListItemButton>
            <ListItemIcon>
            <Place/>
            </ListItemIcon>
            <ListItemText primary="Places"/>
        </ListItemButton>

         <ListItemButton>
            <ListItemIcon>
                <LocalActivity/>
            </ListItemIcon>
                <ListItemText primary="Tickets"/>
        </ListItemButton>

         <ListItemButton>
            <ListItemIcon>
                <Info/>
            </ListItemIcon>
                <ListItemText primary="Help"/>
        </ListItemButton>

    </Box>
  )
}
