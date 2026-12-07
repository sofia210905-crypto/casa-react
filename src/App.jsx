import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout/Layout.jsx';
import HomePage from './pages/HomePage/HomePage.jsx';
import SectionPage from './pages/SectionPage/SectionPage.jsx';
import { NAV_ITEMS } from './config/navigation.js';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        {NAV_ITEMS.slice(1).map((item) => (
          <Route key={item.path} path={item.path} element={<SectionPage title={item.label} />} />
        ))}
        <Route path="/choose" element={<SectionPage title="Выбрать" />} />
      </Route>
    </Routes>
  );
}
