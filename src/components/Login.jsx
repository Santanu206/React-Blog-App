import {useState} from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {login as authLogin} from '../store/authSlice'
import {Button, Input, Logo} from './index'
import { useDispatch } from 'react-redux'
import authService from '../appwrite/auth'
import {useForm} from 'react-hook-form'

function Login() {
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const {register, handleSubmit} = useForm()
    const [error, setError] = useState("")

    const login = async (data) => {
        setError("")
        try {
            const session = await authService.login(data);
            if(session){
                const userData = await authService.getCurrentUser();
                if(userData){
                    dispatch(authLogin({userData}))
                }
                navigate('/')
            }
        } catch (error) {
            setError(error.message)
        }
    }

  return (
    <div className='relative isolate flex min-h-[calc(100vh-4rem)] items-center justify-center overflow-hidden px-4 py-12'>
      <div className='pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(184,90,43,0.08),transparent_42%)]' />
      <div className='mx-auto w-full max-w-md rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-2xl shadow-black/30 sm:p-8'>
        <div className='mb-6 flex justify-center'>
            <span className='inline-block w-full max-w-[140px]'>
                <Logo width='140px' />
            </span>
        </div>
        <h2 className='font-display text-center text-2xl font-semibold leading-tight text-[var(--text-primary)]'>Sign in to your account</h2>
        <p
        className='mt-2 text-center text-sm text-[var(--text-secondary)]'
        >Don&apos;t have any account?&nbsp;
            <Link
            to="/signup"
            className='font-medium text-[var(--accent-primary)] transition-all duration-200 hover:text-[var(--accent-hover)] hover:underline'
            >
                Sign Up
            </Link>
        </p>
        {error && <p className='mt-6 rounded-lg border border-[rgba(181,74,69,0.3)] bg-[rgba(181,74,69,0.12)] p-3 text-sm text-[var(--danger)]'>
            {error}    
        </p>}
        <form onSubmit={handleSubmit(login)} className='mt-8'>
            <div className='space-y-5'>
                <Input
                label = "Email: "
                placeholder="Enter your email"
                type="email"
                {...register("email", {
                    required: true,
                    validate: {
                        matchPatern: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) || "Email address must be a valid address"
                    }
                })}
                />
                <Input
                label="Password: "
                placeholder="Enter your password"
                type="password"
                {...register("password", {
                    required: true
                })}
                />
                <Button
                type="submit"
                className='w-full'
                bgColor='bg-[var(--accent-primary)] hover:bg-[var(--accent-hover)]'
                >
                    Sign In
                </Button>
            </div>
        </form>
      </div>
    </div>
  )
}

export default Login
