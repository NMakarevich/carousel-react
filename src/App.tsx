import './App.scss';
import { slides } from './slides.ts';
import { lazy, Suspense } from 'react';
import { Loading } from '@components/Loading';

const Carousel = lazy(() => import('./components/Carousel/Carousel.tsx'));

function App() {
  return (
    <Suspense fallback={<Loading />}>
      <Carousel orientation={'vertical'} slides={slides} />
    </Suspense>
  );
}
export default App;
