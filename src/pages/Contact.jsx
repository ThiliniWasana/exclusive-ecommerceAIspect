import { useState } from 'react'
import { FiPhone, FiMail } from 'react-icons/fi'
import toast from 'react-hot-toast'

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  })
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!form.name || !form.email || !form.phone || !form.message) {
      toast.error('Please fill in all fields')
      return
    }

    if (!form.email.includes('@')) {
      toast.error('Please enter a valid email')
      return
    }

    setLoading(true)
    try {
      // TODO: connect to backend
      await new Promise(resolve => setTimeout(resolve, 1000))
      toast.success('Message sent successfully!')
      setForm({ name: '', email: '', phone: '', message: '' })
    } catch (err) {
      toast.error('Failed to send message')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">

      {/* Breadcrumb */}
      <p className="text-sm text-gray-400 mb-10">
        Home &nbsp;/&nbsp; <span className="text-black">Contact</span>
      </p>

      {/* Main content */}
      <div className="flex flex-col md:flex-row gap-6">

        {/* LEFT — Contact info */}
        <div className="w-full md:w-80 border border-gray-200 rounded-md p-8 flex flex-col gap-8">

          {/* Call To Us */}
          <div>
            <div className="flex items-center gap-4 mb-4">
              <div className="w-10 h-10 bg-red-500 rounded-full flex items-center justify-center flex-shrink-0">
                <FiPhone className="text-white" size={18} />
              </div>
              <h3 className="font-semibold text-base">Call To Us</h3>
            </div>
            <p className="text-sm text-gray-500 mb-2">
              We are available 24/7, 7 days a week.
            </p>
            <p className="text-sm text-gray-500">
              Phone: +88016111122222
            </p>
          </div>

          {/* Divider */}
          <div className="border-t border-gray-200" />

          {/* Write To Us */}
          <div>
            <div className="flex items-center gap-4 mb-4">
              <div className="w-10 h-10 bg-red-500 rounded-full flex items-center justify-center flex-shrink-0">
                <FiMail className="text-white" size={18} />
              </div>
              <h3 className="font-semibold text-base">Write To US</h3>
            </div>
            <p className="text-sm text-gray-500 mb-2">
              Fill out our form and we will contact you within 24 hours.
            </p>
            <p className="text-sm text-gray-500 mb-2">
              Emails: customer@exclusive.com
            </p>
            <p className="text-sm text-gray-500">
              Emails: support@exclusive.com
            </p>
          </div>
        </div>

        {/* RIGHT — Contact form */}
        <div className="flex-1 border border-gray-200 rounded-md p-8">
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">

            {/* Top row — 3 inputs */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <input
                type="text"
                name="name"
                placeholder="Your Name *"
                value={form.name}
                onChange={handleChange}
                className="bg-gray-100 rounded px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-red-300 w-full"
              />
              <input
                type="email"
                name="email"
                placeholder="Your Email *"
                value={form.email}
                onChange={handleChange}
                className="bg-gray-100 rounded px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-red-300 w-full"
              />
              <input
                type="tel"
                name="phone"
                placeholder="Your Phone *"
                value={form.phone}
                onChange={handleChange}
                className="bg-gray-100 rounded px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-red-300 w-full"
              />
            </div>

            {/* Message textarea */}
            <textarea
              name="message"
              placeholder="Your Message"
              value={form.message}
              onChange={handleChange}
              rows={8}
              className="bg-gray-100 rounded px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-red-300 w-full resize-none"
            />

            {/* Submit button — right aligned */}
            <div className="flex justify-end">
              <button
                type="submit"
                disabled={loading}
                className="bg-red-500 text-white px-10 py-3 rounded hover:bg-red-600 transition text-sm disabled:opacity-60"
              >
                {loading ? 'Sending...' : 'Send Message'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}