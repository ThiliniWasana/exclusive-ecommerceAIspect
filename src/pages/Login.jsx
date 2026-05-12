import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const { login } = useAuth()

  const handleLogin = (e) => {
    e.preventDefault()
    if (!email || !password) {
      setError('Please fill in all fields')
      return
    }
    if (!email.includes('@')) {
      setError('Please enter a valid email')
      return
    }
    // Save user and redirect
    login({ name: email.split('@')[0], email })
    navigate('/')
  }

  return (
    <div className="min-h-screen flex flex-col">
      <div className="flex flex-1">

        {/* Left image */}
        <div className="hidden md:flex w-1/2 bg-[#CBE4E8] items-center justify-center">
          <img
            src="https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=600"
            alt="Shopping"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Right form */}
        <div className="w-full md:w-1/2 flex items-center justify-center px-8 py-16">
          <div className="w-full max-w-md">
            <h2 className="text-3xl font-medium mb-2">Log in to Exclusive</h2>
            <p className="text-gray-500 mb-8">Enter your details below</p>

            {error && (
              <div className="bg-red-50 text-red-500 text-sm px-4 py-3 rounded mb-4 border border-red-200">
                {error}
              </div>
            )}

            <form onSubmit={handleLogin} className="flex flex-col gap-6">
              <div className="border-b border-gray-300 focus-within:border-black transition">
                <input
                  type="email"
                  placeholder="Email"
                  value={email}
                  onChange={e => { setEmail(e.target.value); setError('') }}
                  className="w-full outline-none py-2 text-sm bg-transparent"
                />
              </div>
              <div className="border-b border-gray-300 focus-within:border-black transition">
                <input
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={e => { setPassword(e.target.value); setError('') }}
                  className="w-full outline-none py-2 text-sm bg-transparent"
                />
              </div>
              <div className="flex items-center justify-between mt-2">
                <button
                  type="submit"
                  className="bg-red-500 text-white px-10 py-3 rounded hover:bg-red-600 transition text-sm"
                >
                  Log In
                </button>
                <Link to="/forgot-password" className="text-red-500 text-sm hover:underline">
                  Forget Password?
                </Link>
              </div>
            </form>

            <p className="text-sm text-gray-500 mt-8 text-center">
              Don't have an account?{' '}
              <Link to="/signup" className="text-black font-medium hover:underline">Sign Up</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}