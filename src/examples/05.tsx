import { Suspense } from 'react';
import '../App.css';
import Card from '../components/Card3';
import Loading from '../assets/Loading.svg?react';

function App() {
  return (
    <>
      <Suspense fallback={<Loading />}>
        <Card />
      </Suspense>
    </>
  );
}

export default App;
