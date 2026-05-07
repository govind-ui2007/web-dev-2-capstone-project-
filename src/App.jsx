import React, { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import { useSelector } from 'react-redux'
import Navbar from './components/Navbar'
import Loader from './components/Loader'
import ErrorBoundary from './components/ErrorBoundary'

const Home = lazy(() => import('./pages/Home'))
const Players = lazy(() => import('./pages/Players'))
const PlayerDetail = lazy(() => import('./pages/PlayerDetail'))
const Charts = lazy(() => import('./pages/Charts'))
const Compare = lazy(() => import('./pages/Compare'))

function App() {
  const dark = useSelector((state) => state.theme.dark)

  return (
    <div className={dark ? 'app dark' : 'app'}>
      <Navbar />
      <main className="main-content">
        <ErrorBoundary>
          <Suspense fallback={<Loader />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/players" element={<Players />} />
              <Route path="/players/:id" element={<PlayerDetail />} />
              <Route path="/charts" element={<Charts />} />
              <Route path="/compare" element={<Compare />} />
            </Routes>
          </Suspense>
        </ErrorBoundary>
      </main>
    </div>
  )
}

export default App
