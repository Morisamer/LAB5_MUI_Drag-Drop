import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';

type BuildCardProps = {
  img: string;
  title: string;
  description: string[];
};

function BuildCard({ img, title, description }: BuildCardProps) {
  return (
    <Card sx={{ height: '100%' }}>
      <CardMedia component="img" height="180" image={img} alt={title} />
      <CardContent>
        <Typography variant="h6" component="h3" gutterBottom>
          {title}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {description[0]}
        </Typography>
      </CardContent>
    </Card>
  );
}

export default BuildCard;
