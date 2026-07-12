
import { Route, Routes } from 'react-router-dom';
import './App.css';
import Home from './components/Home';
import Bar from './components/Bar';
import About from './components/About';
import Contact from './components/Contact';
import Projects from './components/Projects';
import Image from './components/Image';


function App() {
  return (
    <div className="App">
    <Bar />
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/about' element={<About/>}/>
        <Route element={<Image/>}/>
        <Route path='/project' element={<Projects/>}/>
        <Route path='/contact' element={<Contact/>}/>

      </Routes>
    </div>
  );
}

export default App;
