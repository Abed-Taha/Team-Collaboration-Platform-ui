import React from 'react';
import Card from '@mui/material/Card';
import Box from '@mui/material/Box';
import type { CardProps } from '@mui/material/Card';

export interface CenteredCardProps extends CardProps {
  children: React.ReactNode;
}

export default function CenteredCard({ children, sx, ...props }: CenteredCardProps) {
  return (
    <Box 
      sx={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        flexGrow: 1, 
        height: '100%',
        p: 2
      }}
    >
      <Card 
        sx={{ 
          width: '100%', 
          maxWidth: 500, 
          p: { xs: 2, md: 4 }, 
          borderRadius: 3, 
          backgroundColor: 'rgba(26, 25, 83, 0.55)',
          backdropFilter: 'blur(16px)',
          border: '1px solid rgba(255,255,255,0.08)',
          boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
          display: 'flex',
          flexDirection: 'column',
          gap: 2,
          ...sx 
        }} 
        {...props}
      >
        {children}
      </Card>
    </Box>
  );
}
