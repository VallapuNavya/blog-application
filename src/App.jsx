import React from 'react'
import {Routes,Route} from 'react-router-dom'
import Home from './pages/Home'
import BlogDetails from './pages/BlogDetails'
import NotFound from './pages/NotFound'
import Header from './components/Header'
function App(){
  return(
    <>
      <Header/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/blogs/:id" element={<BlogDetails />} />
        <Route path="*" element={<NotFound />} />
    </Routes>
    </>
    
  );
}
export default App;


// function App() {
//   return <h1>Hello Navya</h1>;
// }

// export default App;
