import React, {useState} from 'react';
import Login from './Login';
import Dashboard from './Dashboard';
import {useUserStore} from './Store';
import './App.css'

const App =() => {
  const username = useUserStore((state) => state.username);
  const [isLoggedIn, setIsLoggedIn] = useState(!!username);

  return (
    <div className='app'>
      {isLoggedIn ? (
       <Dashboard onLogout={() => setIsLoggedIn(false)}/>
      ) : (
        <Login onLogin={() => setIsLoggedIn(true)}/>
      )}
    </div>
  );
};

export default App;
