import { Link as RouterLink, useParams } from 'react-router-dom';
import Box from '@mui/material/Box';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import Container from '@mui/material/Container';
import Link from '@mui/material/Link';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import structures from '../data';

function getStructureIndex(id: string | undefined) {
  const parsedId = Number(id);
  if (Number.isInteger(parsedId) && parsedId >= 0 && parsedId < structures.length) {
    return parsedId;
  }
  return 0;
}

function Building() {
  const { id } = useParams();
  const structure = structures[getStructureIndex(id)];

  return (
    <div>
      <Navbar active="" />
      <Container maxWidth="lg" sx={{ mt: 3 }}>
        <Breadcrumbs aria-label="навигационная цепочка" sx={{ mb: 2 }}>
          <Link component={RouterLink} to="/" underline="hover">
            Главная
          </Link>
          <Typography color="text.primary">{structure.title}</Typography>
        </Breadcrumbs>

        <Paper elevation={2} sx={{ p: { xs: 2, md: 4 } }}>
          <Typography variant="h4" component="h1" align="center" sx={{ mb: 3 }}>
            {structure.title}
          </Typography>
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
              gap: 3,
              alignItems: 'start',
            }}
          >
            <Box
              component="img"
              src={structure.img}
              alt={structure.title}
              sx={{ width: '100%', borderRadius: 2 }}
            />
            <Box>
              {structure.description.map((paragraph) => (
                <Typography key={paragraph} variant="body1" paragraph sx={{ textAlign: 'justify' }}>
                  {paragraph}
                </Typography>
              ))}
            </Box>
          </Box>
        </Paper>
      </Container>
      <Footer />
    </div>
  );
}

export default Building;
