import React, { useEffect  } from 'react';
import './styles/index.css';
import { Route, Routes } from 'react-router-dom';
import { AuthProvider } from './components/AuthProvider';
import Header from "./components/Header/Header";
import Menu from "./components/MenuPage/Menu";
import Footer from "./components/Footer/Footer";
import Home from './components/Home/Home';
import Login from './components/Login/Login';
import { useAppDispatch } from './Redux/hooks';
import { fetchMenuItems } from './Redux/menuSlice';
import Cart from "./components/Cart/Cart";
import ProtectedRoute from "./components/ProtectedRoute";
import { useTheme} from "./themeContext";



const App: React.FC = () => {
    const dispatch = useAppDispatch();
    const { theme } = useTheme();

    useEffect(() => {
        dispatch(fetchMenuItems());
    }, [dispatch]);

 useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
    }, [theme]);

    return (
        <AuthProvider>
        <div className='app-wrapper'>
            <Header/>
            <div className='app-wrapper-content'>
               
                    <Routes>
                        <Route path="/" element={<Home/>} />
                        <Route path="/menu" element={<Menu />} />
                        <Route path="/login" element={<Login/>} />
                        <Route
                            path="/cart"
                            element={<ProtectedRoute element={<Cart />} />}
                        />
                    </Routes>
          
            </div>
            <Footer />
        </div>
        </AuthProvider>
    );
}

export default App;
