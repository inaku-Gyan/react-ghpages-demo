import { Link, Routes, Route } from 'react-router-dom';

function Home() {
  return (
    <div>
      <h1>Home</h1>
      <p>This is the home page of the React Demo deployed on GitHub Pages.</p>
      <p>
        <Link to="/about">Go to About page</Link>
      </p>
    </div>
  );
}

function About() {
  return (
    <div>
      <h1>About</h1>
      <p>Refresh this page and see if it 404s.</p>
      <p>
        <Link to="/">Back to Home</Link>
      </p>
    </div>
  );
}

function App() {
  return (
    <div style={{ padding: 16 }}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        {/* 兜底：未匹配到的路径也跳到首页 */}
        <Route path="*" element={<Home />} />
      </Routes>
    </div>
  );
}

export default App;