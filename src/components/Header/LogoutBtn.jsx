import {useDispatch} from 'react-redux'
import authService from '../../appwrite/auth'
import {logout} from '../../store/authSlice'

function LogoutBtn() {
    const dispatch = useDispatch();
    const logoutHandler = () => {
        authService.logout()
        .then(() => {
            dispatch(logout());
        })
        .catch((error) => {
            console.log("LogOut failed:", error);            
        })
    }


  return (
    <button 
    className='inline-flex items-center rounded-lg px-3 py-2 text-sm font-medium text-[var(--text-secondary)] transition-all duration-200 hover:bg-[var(--accent-soft)] hover:text-[var(--danger)]'
    onClick={logoutHandler}
    >Logout</button>
  )
}

export default LogoutBtn
