import '../styles/globals.css';
import { useEffect, useState, createContext } from 'react';
import axios from 'axios';
import Navbar from '../components/Navbar';

export const UserContext = createContext();

function MyApp({ Component, pageProps }) {
  const [user, setUser] = useState(null);
  useEffect(() => {
    (async () => {
      try {
        const res = await axios.get('/api/user');
        setUser(res.data.user);
      } catch (err) {
        setUser(null);
      }
    })();
  }, []);
  return (
    <UserContext.Provider value={{ user, setUser }}>
      <div className="min-h-screen">
        <Navbar />
        <main className="p-4 md:p-8 max-w-6xl mx-auto">
          <Component {...pageProps} />
        </main>
      </div>
    </UserContext.Provider>
  );
}

export default MyApp;
