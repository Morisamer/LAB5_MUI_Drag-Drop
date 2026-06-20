import Grid from '@mui/material/Grid';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import Typography from '@mui/material/Typography';
import type { TTasks, TQuiz } from '../quizData';
import SortableList from './SortableList';

interface ComponentProps {
  index: number;
  type: TQuiz['type'];
  tasks: TTasks;
  answers: string[];
}

function Matching({ index, type, tasks, answers }: ComponentProps) {
  if (type === 'S') {
    return (
      <Grid container spacing={2} justifyContent="center">
        <Grid size={{ xs: 12, md: 8 }}>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
            Перетащите элементы так, чтобы они располагались в правильном порядке.
          </Typography>
          <SortableList index={index} answers={answers} />
        </Grid>
      </Grid>
    );
  }

  return (
    <Grid container spacing={2}>
      <Grid size={{ xs: 12, md: 6 }}>
        <List dense>
          {tasks.map((item, taskIndex) => (
            <ListItem key={item.question} disablePadding sx={{ mb: 1 }}>
              <ListItemButton
                sx={{
                  border: '1px solid gray',
                  borderRadius: '5px',
                  textAlign: 'right',
                  bgcolor: 'background.paper',
                }}
              >
                <ListItemText primary={item.question} />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Grid>
      <Grid size={{ xs: 12, md: 6 }}>
        <SortableList index={index} answers={answers} />
      </Grid>
    </Grid>
  );
}

export default Matching;
