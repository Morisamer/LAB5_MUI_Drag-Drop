import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import structures from '../../data';
import BuildCard from './BuildCard';

function Content() {
  return (
    <Box component="section">
      <Typography variant="h5" component="h2" sx={{ mb: 2 }}>
        Каталог сооружений
      </Typography>
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
          gap: 2,
        }}
      >
        {structures.slice(0, 6).map((structure) => (
          <BuildCard
            key={structure.title}
            img={structure.img}
            title={structure.title}
            description={structure.description}
          />
        ))}
      </Box>
    </Box>
  );
}

export default Content;
