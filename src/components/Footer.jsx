import { FiFacebook, FiTwitter, FiInstagram, FiLinkedin } from 'react-icons/fi'

export default function Footer() {
  return (
    <footer className="bg-black text-white mt-16 pt-12 pb-6 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10">

        {/* Brand + Subscribe */}
        <div className="lg:col-span-1">
          <h2 className="text-2xl font-bold mb-4">Exclusive</h2>
          <p className="font-semibold mb-2">Subscribe</p>
          <p className="text-sm text-gray-400 mb-3">Get 10% off your first order</p>
          <div className="flex items-center border border-gray-500 rounded px-3 py-2 gap-2">
            <input
              type="email"
              placeholder="Enter your email"
              className="bg-transparent text-sm outline-none flex-1 text-white placeholder-gray-500"
            />
            <button className="text-white text-lg">➤</button>
          </div>
        </div>

        {/* Support */}
        <div>
          <h3 className="font-semibold text-lg mb-4">Support</h3>
          <ul className="text-sm text-gray-400 space-y-2">
            <li>111 Bijoy sarani, Dhaka, DH 1515, Bangladesh.</li>
            <li>exclusive@gmail.com</li>
            <li>+88015-88888-9999</li>
          </ul>
        </div>

        {/* Account */}
        <div>
          <h3 className="font-semibold text-lg mb-4">Account</h3>
          <ul className="text-sm text-gray-400 space-y-2">
            {['My Account', 'Login / Register', 'Cart', 'Wishlist', 'Shop'].map(item => (
              <li key={item}><a href="#" className="hover:text-white">{item}</a></li>
            ))}
          </ul>
        </div>

        {/* Quick Link */}
        <div>
          <h3 className="font-semibold text-lg mb-4">Quick Link</h3>
          <ul className="text-sm text-gray-400 space-y-2">
            {['Privacy Policy', 'Terms Of Use', 'FAQ', 'Contact'].map(item => (
              <li key={item}><a href="#" className="hover:text-white">{item}</a></li>
            ))}
          </ul>
        </div>

        {/* Download App */}
        <div>
          <h3 className="font-semibold text-lg mb-4">Download App</h3>
          <p className="text-xs text-gray-500 mb-3">Save $3 with App New User Only</p>
          <div className="flex flex-col gap-2 mb-4">
            <img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" alt="Google Play" className="h-9 w-auto" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg" alt="App Store" className="h-9 w-auto" />
          </div>
          <div className="flex gap-4 text-xl">
            <FiFacebook className="cursor-pointer hover:text-gray-300" />
            <FiTwitter className="cursor-pointer hover:text-gray-300" />
            <FiInstagram className="cursor-pointer hover:text-gray-300" />
            <FiLinkedin className="cursor-pointer hover:text-gray-300" />
          </div>
        </div>
      </div>

      <div className="border-t border-gray-700 mt-10 pt-4 text-center text-sm text-gray-500">
        © Copyright Rimel 2022. All right reserved
      </div>
    </footer>
  )
}