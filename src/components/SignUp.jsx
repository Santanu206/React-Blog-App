import {useState} from 'react'
import authService from '../appwrite/auth'
import { Link, useNavigate } from 'react-router-dom'
import { login } from '../store/authSlice'
import {Button, Input, Logo} from './index.js'
import { useDispatch } from 'react-redux'
import { useForm } from 'react-hook-form'

function SignUp() {
    const dispatch = useDispatch()
    const navigate = useNavigate();
    const [error, setError] = useState("")
    const {
        register,
        handleSubmit,
        formState: { isSubmitting },
    } = useForm()

    const signup = async(data) => {
        setError("")
        try {
            const userData = await authService.createAccount(data);
            if(userData){
                const userData = await authService.getCurrentUser()
                if(userData){
                    dispatch(login({userData}))
                }
                navigate('/')
            }
        } catch (error) {
            if (error?.code === 429 || error?.type === "general_rate_limit_exceeded") {
                setError("Too many signup attempts. Please wait before trying again.")
            }
            else if(error?.code === 409 || error?.type === "user_already_exists"){
                setError("User already exist. Please try with a different email");
            }
            else {
                setError(error?.message || "Unable to create your account.")
            }
        }
    }

  return (
    <div className='relative isolate flex min-h-[calc(100vh-4rem)] items-center justify-center overflow-hidden px-4 py-12'>
      <div className='pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(184,90,43,0.08),transparent_42%)]' />
      <div className='mx-auto w-full max-w-md rounded-2xl border border-(--border-subtle) bg-(--bg-surface) p-6 shadow-2xl shadow-black/30 sm:p-8'>
        <div className='mb-6 flex justify-center'>
            <span className='inline-block w-full max-w-35'>
                <Logo width='140px' />
            </span>
        </div>
        <h2 className='font-display text-center text-2xl font-semibold leading-tight text-(--text-primary)'>Sign up to create your account</h2>
        <p
        className='mt-2 text-center text-sm text-(--text-secondary)'
        >Already have an account?&nbsp;
            <Link
            to="/login"
            className='font-medium text-(--accent-primary) transition-all duration-200 hover:text-(--accent-hover) hover:underline'
            >
                Sign In
            </Link>
        </p>
        {error && <p className='mt-6 rounded-lg border border-[rgba(181,74,69,0.3)] bg-[rgba(181,74,69,0.12)] p-3 text-sm text-(--danger)'>
            {error}    
        </p>}
        <form onSubmit={handleSubmit(signup)}>
            <div className='space-y-5'>
                <Input
                label="Full Name: "
                placeholder="Enter your full name"
                {...register("name", {
                    required: true
                })}
                />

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
                    required:true
                })}
                />
                <Button
                    type="submit"
                    disabled={isSubmitting}
                    className='w-full'
                    bgColor='bg-[var(--accent-primary)] hover:bg-[var(--accent-hover)]'
                >
                    {isSubmitting ? "Creating Account..." : "Create Account"}
                </Button>
            </div>
        </form>
      </div>
    </div>
  )
}

export default SignUp
