import { useSuspenseQuery } from '@tanstack/react-query';
import '../App.css';
import createTodoQueryOptions from '../queryOptions/createTodoQueryOptions';

function App() {
  const { data } = useSuspenseQuery(createTodoQueryOptions());

  return (
    <>
      <div>{data[0]?.title}</div>
    </>
  );
}

export default App;
