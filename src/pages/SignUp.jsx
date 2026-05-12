import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function SignUp() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleSignUp = (e) => {
    e.preventDefault()
    if (!name || !email || !password) {
      setError('Please fill in all fields')
      return
    }
    if (!email.includes('@')) {
      setError('Please enter a valid email')
      return
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters')
      return
    }
    // TODO: connect to backend
    console.log('Signing up:', { name, email, password })
    navigate('/')
  }

  const handleGoogle = () => {
    // TODO: implement Google OAuth
    console.log('Google sign up clicked')
  }

  return (
    <div className="min-h-screen flex flex-col">
      <div className="flex flex-1">

        {/* Left image side */}
        <div className="hidden md:flex w-1/2 bg-[#CBE4E8] items-center justify-center">
          <img
            src="https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=600"
            alt="Shopping"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Right form side */}
        <div className="w-full md:w-1/2 flex items-center justify-center px-8 py-16">
          <div className="w-full max-w-md">
            <h2 className="text-3xl font-medium mb-2">Create an account</h2>
            <p className="text-gray-500 mb-8">Enter your details below</p>

            {error && (
              <div className="bg-red-50 text-red-500 text-sm px-4 py-3 rounded mb-4 border border-red-200">
                {error}
              </div>
            )}

            <form onSubmit={handleSignUp} className="flex flex-col gap-6">
              <div className="border-b border-gray-300 focus-within:border-black transition">
                <input
                  type="text"
                  placeholder="Name"
                  value={name}
                  onChange={e => { setName(e.target.value); setError('') }}
                  className="w-full outline-none py-2 text-sm bg-transparent"
                />
              </div>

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

              <button
                type="submit"
                className="w-full bg-red-500 text-white py-3 rounded hover:bg-red-600 transition text-sm mt-2"
              >
                Create Account
              </button>
            </form>

            {/* Google sign up */}
            <button
              onClick={handleGoogle}
              className="w-full flex items-center justify-center gap-3 border border-gray-300 py-3 rounded mt-4 hover:bg-gray-50 transition text-sm"
            >
              <img
                src="https://www.google.com/favicon.ico"
                alt="Google"
                className="w-5 h-5"
              />
              Sign up with Google
            </button>

            <p className="text-sm text-gray-500 mt-6 text-center">
              Already have an account?{' '}
              <Link to="/login" className="text-black font-medium hover:underline">
                Log In
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}