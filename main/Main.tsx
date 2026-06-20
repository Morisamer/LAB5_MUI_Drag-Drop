import Container from '@mui/material/Container';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Gallery from './components/Gallery';
import Content from './components/Content';

function Main() {
  return (
    <div>
      <Navbar active="1" />
      <Container maxWidth="lg" sx={{ mt: 3 }}>
        <Gallery />
        <Content />
      </Container>
      <Footer />
    </div>
  );
}

export default Main;
