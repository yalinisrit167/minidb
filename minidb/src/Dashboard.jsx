import React from 'react';
import {useUserStore} from './Store';
import './App.css';

const Dashboard = ({onLogout}) => {
    const {username, theme , toggleTheme, logout} = useUserStore();

    const handleLogout = () => {
        logout();
        onLogout();
    }


return (
    <div className={`dashboard ${theme}`}>
        <div className='dashboard-header'>
            <h2>Welcome, {username}</h2>
            <div>
                <button onClick={toggleTheme}>
                    {theme === 'light' ? 'Dark' : 'Light'}
                </button>
                <button className='logout' onClick={handleLogout}>
                    Logout
                </button>
            </div>
        </div>

        <div className='cards-container'>
            <div className='card'>Tasks</div>
            <div className='card'>Schedule</div>
            <div className='card'>Help and Security</div>
            <div className='card'>Settings</div>
        </div>
    </div>
);
};
export default Dashboard;