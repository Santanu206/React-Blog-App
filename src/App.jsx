import { useState, useEffect } from 'react'
import {useDispatch} from 'react-redux'
import authSerive from './appwrite/auth'
import {login, logout} from './store/authSlice'
import { Footer, Header } from './components';
import {Outlet} from 'react-router-dom'

function App() {
  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch();

  useEffect(() => {
    authSerive.getCurrentUser()
    .then((userData) => {
      if(userData){
        dispatch(login({userData}))
      }
      else{
        dispatch(logout())
      }
    })
    .finally(() => setLoading(false))
  }, [dispatch])
  

  return !loading ? (
    <div className='min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)]'>
      <div className='flex min-h-screen flex-col'>
        <Header />
        <main className='flex-1'>
          <Outlet />
        </main>
        <Footer />
      </div>
    </div>
  ) : null
}

export default App
