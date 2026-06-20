import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

function Footer() {
  return (
    <Box component="footer" sx={{ mt: 4, py: 3, textAlign: 'center', bgcolor: '#f1f5f9' }}>
      <Typography variant="body2" color="text.secondary">
        Лабораторная работа: TypeScript, React, MUI, Drag and Drop, Redux
      </Typography>
    </Box>
  );
}

export default Footer;
