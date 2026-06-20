import { Link as RouterLink } from 'react-router-dom';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardActionArea from '@mui/material/CardActionArea';
import CardMedia from '@mui/material/CardMedia';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import structures from '../../data';

function Gallery() {
  return (
    <Box component="section" sx={{ mb: 4 }}>
      <Typography variant="h4" component="h1" align="center" sx={{ mb: 3 }}>
        Самые высокие здания и сооружения
      </Typography>
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            sm: 'repeat(2, 1fr)',
            md: 'repeat(5, 1fr)',
          },
          gap: 2,
        }}
      >
        {structures.map((structure, index) => (
          <Card key={structure.title}>
            <CardActionArea component={RouterLink} to={`/building/${index}`}>
              <CardMedia
                component="img"
                height="140"
                image={structure.img}
                alt={structure.title}
              />
              <CardContent sx={{ minHeight: 72 }}>
                <Typography variant="body2" fontWeight={600} align="center">
                  {structure.title}
                </Typography>
              </CardContent>
            </CardActionArea>
          </Card>
        ))}
      </Box>
    </Box>
  );
}

export default Gallery;
