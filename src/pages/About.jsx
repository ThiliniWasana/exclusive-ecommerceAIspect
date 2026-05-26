import { useState } from 'react'
import { FiTwitter, FiInstagram, FiLinkedin } from 'react-icons/fi'
import { TbTruckDelivery } from 'react-icons/tb'
import { MdHeadsetMic, MdVerified } from 'react-icons/md'
import { BsShopWindow, BsCurrencyDollar, BsPeopleFill, BsBagCheck } from 'react-icons/bs'

const STATS = [
  { id: 1, icon: <BsShopWindow size={32} />,     value: '10.5k', label: 'Sallers active our site',    active: false },
  { id: 2, icon: <BsCurrencyDollar size={32} />, value: '33k',   label: 'Monthly Product Sale',       active: true  },
  { id: 3, icon: <BsPeopleFill size={32} />,     value: '45.5k', label: 'Customer active in our site',active: false },
  { id: 4, icon: <BsBagCheck size={32} />,       value: '25k',   label: 'Annual gross sale in our site', active: false },
]

const TEAM = [
  {
    id: 1,
    name: 'Tom Cruise',
    role: 'Founder & Chairman',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400',
  },
  {
    id: 2,
    name: 'Emma Watson',
    role: 'Managing Director',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400',
  },
  {
    id: 3,
    name: 'Will Smith',
    role: 'Product Designer',
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400',
  },
]

const SERVICES = [
  {
    icon: <TbTruckDelivery size={40} />,
    title: 'FREE AND FAST DELIVERY',
    desc: 'Free delivery for all orders over $140',
  },
  {
    icon: <MdHeadsetMic size={40} />,
    title: '24/7 CUSTOMER SERVICE',
    desc: 'Friendly 24/7 customer support',
  },
  {
    icon: <MdVerified size={40} />,
    title: 'MONEY BACK GUARANTEE',
    desc: 'We return money within 30 days',
  },
]

export default function About() {
  const [activeTeam, setActiveTeam] = useState(1)

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">

      {/* Breadcrumb */}
      <p className="text-sm text-gray-400 mb-10">
        Home &nbsp;/&nbsp; <span className="text-black">About</span>
      </p>

      {/* ── Our Story ── */}
      <div className="flex flex-col md:flex-row items-center gap-12 mb-20">

        {/* Left text */}
        <div className="flex-1">
          <h1 className="text-4xl font-bold mb-6">Our Story</h1>
          <p className="text-gray-500 text-sm leading-7 mb-4">
            Launched in 2015, Exclusive is South Asia's premier online shopping
            marketplace with an active presence in Bangladesh. Supported by a wide
            range of tailored marketing, data and service solutions, Exclusive has
            10,500 sellers and 300 brands and serves 3 million customers across
            the region.
          </p>
          <p className="text-gray-500 text-sm leading-7">
            Exclusive has more than 1 Million products to offer, growing at a very
            fast rate. Exclusive offers a diverse assortment in categories ranging
            from consumer.
          </p>
        </div>

        {/* Right image */}
        <div className="flex-1">
          <img
            src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=700"
            alt="Our Story"
            className="w-full h-96 object-cover rounded-md"
          />
        </div>
      </div>

      {/* ── Stats ── */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
        {STATS.map(stat => (
          <div
            key={stat.id}
            className={`flex flex-col items-center justify-center border rounded-md py-8 px-4 gap-3 transition-all cursor-pointer
              ${stat.active
                ? 'bg-red-500 text-white border-red-500'
                : 'bg-white text-gray-800 border-gray-300 hover:bg-red-500 hover:text-white hover:border-red-500'
              }`}
          >
            {/* Icon circle */}
            <div className={`w-16 h-16 rounded-full flex items-center justify-center
              ${stat.active ? 'bg-white bg-opacity-20' : 'bg-gray-100'}`}>
              <div className={`w-12 h-12 rounded-full flex items-center justify-center
                ${stat.active ? 'bg-white text-red-500' : 'bg-gray-800 text-white'}`}>
                {stat.icon}
              </div>
            </div>
            <p className="text-2xl font-bold">{stat.value}</p>
            <p className={`text-xs text-center ${stat.active ? 'text-white' : 'text-gray-500'}`}>
              {stat.label}
            </p>
          </div>
        ))}
      </div>

      {/* ── Team ── */}
      <div className="mb-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TEAM.map(member => (
            <div key={member.id} className="flex flex-col">

              {/* Photo */}
              <div className="bg-gray-100 rounded-md overflow-hidden h-80">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover object-top"
                />
              </div>

              {/* Info */}
              <div className="mt-4">
                <h3 className="text-xl font-semibold">{member.name}</h3>
                <p className="text-gray-500 text-sm mt-1">{member.role}</p>

                {/* Social icons */}
                <div className="flex items-center gap-3 mt-3">
                  <a href="#" className="hover:text-red-500 transition">
                    <FiTwitter size={18} />
                  </a>
                  <a href="#" className="hover:text-red-500 transition">
                    <FiInstagram size={18} />
                  </a>
                  <a href="#" className="hover:text-red-500 transition">
                    <FiLinkedin size={18} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Dots pagination */}
        <div className="flex justify-center gap-2 mt-8">
          {[0, 1, 2, 3, 4].map(i => (
            <button
              key={i}
              onClick={() => setActiveTeam(i)}
              className={`w-3 h-3 rounded-full border-2 transition
                ${activeTeam === i
                  ? 'bg-red-500 border-red-500'
                  : 'bg-white border-gray-400'
                }`}
            />
          ))}
        </div>
      </div>

      {/* ── Services ── */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-10 border-t border-gray-100">
        {SERVICES.map((service, i) => (
          <div key={i} className="flex flex-col items-center text-center gap-3">

            {/* Icon circle */}
            <div className="w-16 h-16 rounded-full bg-gray-200 flex items-center justify-center">
              <div className="w-12 h-12 rounded-full bg-black text-white flex items-center justify-center">
                {service.icon}
              </div>
            </div>

            <h4 className="font-semibold text-sm tracking-wide">{service.title}</h4>
            <p className="text-gray-500 text-xs">{service.desc}</p>
          </div>
        ))}
      </div>

    </div>
  )
}