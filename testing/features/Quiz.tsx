import * as React from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from '../../store';
import { quiz, TQuiz } from '../quizData';
import Matching from './Matching';
import { resetLists } from './quizSlice';

function shuffleArray<T>(items: T[]): T[] {
  const result = [...items];

  for (let index = result.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [result[index], result[swapIndex]] = [result[swapIndex], result[index]];
  }

  return result;
}

function getInitialAnswers(item: TQuiz): string[] {
  if (item.type === 'S') {
    return shuffleArray(item.tasks.map((task) => task.question));
  }

  return shuffleArray(item.tasks.map((task) => task.answer));
}

function createInitialLists(): string[][] {
  return quiz.map((item) => getInitialAnswers(item));
}

function getCorrectAnswers(item: TQuiz): string[] {
  if (item.type === 'S') {
    return [...item.tasks]
      .sort((first, second) => Number(first.answer) - Number(second.answer))
      .map((task) => task.question);
  }

  return item.tasks.map((task) => task.answer);
}

function countCorrectAnswers(item: TQuiz, userAnswers: string[] = []): number {
  const correctAnswers = getCorrectAnswers(item);

  return correctAnswers.reduce((count, correctAnswer, index) => {
    return count + (userAnswers[index] === correctAnswer ? 1 : 0);
  }, 0);
}

function Quiz() {
  const dispatch = useDispatch();
  const lists = useSelector((state: RootState) => state.lists.lists);
  const [showResults, setShowResults] = React.useState(false);

  React.useEffect(() => {
    dispatch(resetLists(createInitialLists()));
  }, [dispatch]);

  const handleCheck = () => {
    setShowResults(true);
  };

  const handleRestart = () => {
    dispatch(resetLists(createInitialLists()));
    setShowResults(false);
  };

  return (
    <Container maxWidth="md" sx={{ mt: 3 }}>
      {quiz.map((item, index) => (
        <Paper key={item.id} component="section" elevation={1} sx={{ m: 2, p: 2 }}>
          <Typography variant="h5" gutterBottom>
            {index + 1}. {item.title}
          </Typography>
          <Matching
            index={index}
            type={item.type}
            tasks={item.tasks}
            answers={lists[index] ?? getInitialAnswers(item)}
          />
        </Paper>
      ))}

      <Box sx={{ display: 'flex', justifyContent: 'space-around', gap: 2, flexWrap: 'wrap', my: 3 }}>
        <Button variant="contained" onClick={handleCheck}>
          Проверить
        </Button>
        <Button variant="contained" onClick={handleRestart}>
          Начать снова
        </Button>
      </Box>

      {showResults && (
        <Paper elevation={1} sx={{ p: 2, mb: 3, textAlign: 'center' }}>
          <Typography variant="h5" gutterBottom>
            Результаты теста
          </Typography>
          <Stack spacing={0.5}>
            {quiz.map((item, index) => {
              const correctCount = countCorrectAnswers(item, lists[index]);
              const totalCount = item.tasks.length;
              const text = correctCount === totalCount
                ? 'Все ответы верные.'
                : `Верных ответов: ${correctCount} из ${totalCount}.`;

              return (
                <Typography key={item.id} variant="body1">
                  Задание {index + 1}. {text}
                </Typography>
              );
            })}
          </Stack>
        </Paper>
      )}
    </Container>
  );
}

export default Quiz;
