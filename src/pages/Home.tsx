import type { RootState } from '../redux/store';
import { useSelector, useDispatch } from 'react-redux';
import { decrement, increment, incrementByAmount } from '../redux/counterSlice';
import { useState } from 'react';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

const Home = () => {
  const count = useSelector((state: RootState) => state.counter.value);
  const dispatch = useDispatch();

  const [amount, setAmount] = useState<string>('');

  const handleIncrement = () => {
    const numericAmount = Number(amount);

    dispatch(incrementByAmount(numericAmount));
    setAmount('');
  };
  return (
    <Container>
      <Typography>Heloo</Typography>
      <Box sx={{ display: 'flex', justifyContent: 'center', gap: '20px' }}>
        <Button variant="contained" onClick={() => dispatch(increment())}>
          Increment
        </Button>
        <span>{count}</span>
        <Button variant="contained" onClick={() => dispatch(decrement())}>
          Decrement
        </Button>

        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="Enter an amount"
        />
        <Button variant="contained" onClick={handleIncrement}>
          Increment
        </Button>
      </Box>
    </Container>
  );
};

export default Home;
