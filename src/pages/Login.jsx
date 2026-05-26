import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import toast from 'react-hot-toast'

export default function Login() {
  const [email,    setEmail]    = useState('')
  const [password, setPassword] = useState('')
  const [loading,  setLoading]  = useState(false)
  const { login } = useAuth()
  const navigate  = useNavigate()

  const handleLogin = async (e) => {
    e.preventDefault()

    if (!email || !password) {
      toast.error('Please fill in all fields')
      return
    }

    setLoading(true)
    try {
      await login(email, password)
      toast.success('Welcome back!')
      navigate('/')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed')
    } finally {
      setLoading(false)
    }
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

            <form onSubmit={handleLogin} className="flex flex-col gap-6">
              <div className="border-b border-gray-300 focus-within:border-black transition">
                <input
                  type="email"
                  placeholder="Email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="w-full outline-none py-2 text-sm bg-transparent"
                />
              </div>

              <div className="border-b border-gray-300 focus-within:border-black transition">
                <input
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  className="w-full outline-none py-2 text-sm bg-transparent"
                />
              </div>

              <div className="flex items-center justify-between mt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="bg-red-500 text-white px-10 py-3 rounded hover:bg-red-600 transition text-sm disabled:opacity-60"
                >
                  {loading ? 'Logging in...' : 'Log In'}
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