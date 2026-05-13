import './App.css';
import './index.css';

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Home from './Pages/Home/Home';
import LoginPage from './Pages/LoginPage/LoginPage';

import PrivateRoute from './Components/PrivateRoute/PrivateRoute';
import { HeaderMegaMenu } from './Components/Navbar/HeaderMegaMenu';

import '@mantine/core/styles.css';

import { MantineProvider } from '@mantine/core';
import ProfilePage from './Pages/Profile/ProfilePage';
import UrlShortner from './Pages/ShortUrls/UrlShortner';
import UrlHistory from './Pages/ShortUrls/UrlHistory';

function App() {
  return (
    <MantineProvider>
      <Router>
        <HeaderMegaMenu />

        <Routes>
          <Route path='/' element={<Home />} />

          <Route path='/login' element={<LoginPage />} />
          <Route path='/profile' element={<ProfilePage/>} />
          <Route path='/url-shortner' element={<UrlShortner />} />
           <Route path='/url-history' element={<UrlHistory />} />

          <Route element={<PrivateRoute />}>
            {/* Protected routes go here */}
          </Route>
        </Routes>
      </Router>
    </MantineProvider>
  );
}

export default App;