import { useQuery } from '@tanstack/react-query';
import '../App.css';
import createTodoQueryOptions from '../queryOptions/createTodoQueryOptions';

function App() {
  const { data } = useQuery(createTodoQueryOptions());

  return (
    <>
      <div>{data?.[0]?.title}</div>
    </>
  );
}

export default App;
