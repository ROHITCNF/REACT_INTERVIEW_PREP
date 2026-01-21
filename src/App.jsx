import './App.css'
import { lazy, Suspense } from 'react'
const Debounce = lazy(() => import('./interview/Debounce'));
const Throttle = lazy(() => import('./interview/Throttle'));
const UseContext = lazy(() => import('./interview/UseContext/useContext'));
const LazyLoad = lazy(() => import('./interview/lazyload/LazyLoad'));



function App() {

  return (
    <div>
      <Suspense fallback={<div>Loading...</div>}>
        {/* <Debounce /> */}
        {/* <Throttle /> */}
        {/* <UseContext /> */}
        <LazyLoad />
      </Suspense>
    </div>
  )
}

export default App
