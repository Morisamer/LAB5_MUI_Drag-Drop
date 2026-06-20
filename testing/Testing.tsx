import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Quiz from './features/Quiz';

function Testing() {
  return (
    <div>
      <Navbar active="4" />
      <Container maxWidth="lg" sx={{ mt: 3 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Проверь себя
        </Typography>
        <Typography variant="body1" color="text.secondary" gutterBottom>
          Выполните задания на сопоставление и сортировку по материалам сайта.
        </Typography>
      </Container>
      <Quiz />
      <Footer />
    </div>
  );
}

export default Testing;
