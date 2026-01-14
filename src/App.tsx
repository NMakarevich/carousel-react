import './App.scss';
import { Carousel } from './components/Carousel';
import { slides } from './slides.ts';

function App() {
  return <Carousel orientation={'vertical'} slides={slides} />;
}

export default App;
