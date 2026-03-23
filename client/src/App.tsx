import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout'
import BoardPage from './pages/Board'
import DesignPage from './pages/Design'
import EnginePage from './pages/Engine'
import IterationPage from './pages/Iteration'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Navigate to="/board" replace />} />
          <Route path="board" element={<BoardPage />} />
          <Route path="design" element={<DesignPage />} />
          <Route path="engine" element={<EnginePage />} />
          <Route path="iteration" element={<IterationPage />} />
        </Route>
      </Routes>
    </Router>
  )
}

export default App