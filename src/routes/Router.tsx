import { Route, Routes } from 'react-router'
import NotFound from '@/pages/NotFound'
import HomePage from '@/pages/HomePage'
// import HomePage1 from '@/components/ui/ContentSection'

/** Application Routes */
export default function Router() {
  return (
    <Routes>
      {/* Default route (index = "/") */}
      <Route index element={<HomePage />} />

      {/* About1 page route */}
      {/* <Route path="/about" element={<HomePage1 />} /> */}

      {/* Not found (fallback) route */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
