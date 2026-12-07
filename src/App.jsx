import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout/Layout.jsx';
import HomePage from './pages/HomePage/HomePage.jsx';
import SectionPage from './pages/SectionPage/SectionPage.jsx';
import { SECTION_PAGES } from './config/navigation.js';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        {SECTION_PAGES.map((section) => (
          <Route
            key={section.path}
            path={section.path}
            element={<SectionPage title={section.title} />}
          />
        ))}
      </Route>
    </Routes>
  );
}
