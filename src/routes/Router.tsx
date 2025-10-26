import { Route, Routes } from 'react-router'
import NotFound from '@/pages/NotFound'
import HomePage from '@/pages/HomePage'

/** Application Routes */
export default function Router() {

    return <Routes>
        <Route index element={<HomePage />} />
        <Route path='*' element={<NotFound />} />
    </Routes>
}