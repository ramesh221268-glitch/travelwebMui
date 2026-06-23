import { Box, Card, CardContent, CardHeader, CardMedia, Typography } from '@mui/material'
import React from 'react'
import toure from "../assets/toure.jpg"

export default function Center() {
  return (
       <Card sx={{ maxWidth: 345 }}>
      <CardHeader    
     
        title="Shrimp and Chorizo Paella"
        subheader="September 14, 2016"
      />
      <CardMedia
        component="img"
        height="194"
        src={toure}
        alt="Paella dish"
      />
      <CardContent>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          This impressive paella is a perfect party dish and a fun meal to cook
          together with your guests. Add 1 cup of frozen peas along with the mussels,
          if you like.
        </Typography>
      </CardContent>
      </Card>);
      
}
