import {useEffect} from 'react'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'

export default function Protected({children, authentication=true}) {

    const navigate = useNavigate()
    const authStatus = useSelector(state => state.auth.status)

    useEffect(() => {
        if(authentication && authStatus !== authentication){
            navigate("/login")
        }
        else if(!authentication && authStatus !== authentication){
            navigate('/')
        }
    }, [authStatus, navigate, authentication])

  return authStatus === authentication ? <>{children}</> : (
    <div className='flex min-h-[calc(100vh-4rem)] items-center justify-center text-sm text-[var(--text-secondary)]'>
      Loading...
    </div>
  )
}

