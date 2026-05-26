import { useState } from "react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

export default function Checkout() {
  const { cart, cartTotal, clearCart, loading } = useCart();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    firstName: "",
    companyName: "",
    streetAddress: "",
    apartment: "",
    townCity: "",
    phoneNumber: "",
    emailAddress: "",
    saveInfo: false,
    paymentMethod: "cash",
    coupon: "",
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handlePlaceOrder = () => {
    if (
      !form.firstName ||
      !form.streetAddress ||
      !form.townCity ||
      !form.phoneNumber ||
      !form.emailAddress
    ) {
      toast.error("Please fill in all required fields");
      return;
    }
    toast.success("Order placed successfully! 🎉");
    clearCart();
    navigate("/");
  };
  
  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-20 text-center text-gray-400">
        Loading checkout...
      </div>
    );
  }
  // Find this:
  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-20 text-center">
        <p className="text-2xl font-medium text-gray-400 mb-4">
          No items to checkout
        </p>
        <button
          onClick={() => navigate("/products")}
          className="bg-red-500 text-white px-8 py-3 rounded hover:bg-red-600 transition text-sm"
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      {/* Breadcrumb */}
      <p className="text-sm text-gray-400 mb-8">
        Account &nbsp;/&nbsp; My Account &nbsp;/&nbsp; Products &nbsp;/&nbsp;
        View Cart &nbsp;/&nbsp; <span className="text-black">Checkout</span>
      </p>

      <h2 className="text-3xl font-medium mb-10">Billing Details</h2>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* LEFT — Billing form */}
        <div className="flex-1 flex flex-col gap-5">
          {/* First Name */}
          <div>
            <label className="text-sm font-medium mb-1 block">
              First Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="firstName"
              value={form.firstName}
              onChange={handleChange}
              className="w-full bg-gray-100 rounded px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-red-300"
            />
          </div>

          {/* Company Name */}
          <div>
            <label className="text-sm font-medium mb-1 block">
              Company Name
            </label>
            <input
              type="text"
              name="companyName"
              value={form.companyName}
              onChange={handleChange}
              className="w-full bg-gray-100 rounded px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-red-300"
            />
          </div>

          {/* Street Address */}
          <div>
            <label className="text-sm font-medium mb-1 block">
              Street Address <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="streetAddress"
              value={form.streetAddress}
              onChange={handleChange}
              className="w-full bg-gray-100 rounded px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-red-300"
            />
          </div>

          {/* Apartment */}
          <div>
            <label className="text-sm font-medium mb-1 block">
              Apartment, floor, etc. (optional)
            </label>
            <input
              type="text"
              name="apartment"
              value={form.apartment}
              onChange={handleChange}
              className="w-full bg-gray-100 rounded px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-red-300"
            />
          </div>

          {/* Town / City */}
          <div>
            <label className="text-sm font-medium mb-1 block">
              Town / City <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="townCity"
              value={form.townCity}
              onChange={handleChange}
              className="w-full bg-gray-100 rounded px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-red-300"
            />
          </div>

          {/* Phone Number */}
          <div>
            <label className="text-sm font-medium mb-1 block">
              Phone Number <span className="text-red-500">*</span>
            </label>
            <input
              type="tel"
              name="phoneNumber"
              value={form.phoneNumber}
              onChange={handleChange}
              className="w-full bg-gray-100 rounded px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-red-300"
            />
          </div>

          {/* Email Address */}
          <div>
            <label className="text-sm font-medium mb-1 block">
              Email Address <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              name="emailAddress"
              value={form.emailAddress}
              onChange={handleChange}
              className="w-full bg-gray-100 rounded px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-red-300"
            />
          </div>

          {/* Save info checkbox */}
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              name="saveInfo"
              checked={form.saveInfo}
              onChange={handleChange}
              className="w-4 h-4 accent-red-500"
            />
            <span className="text-sm">
              Save this information for faster check-out next time
            </span>
          </label>
        </div>

        {/* RIGHT — Order summary */}
        <div className="w-full lg:w-96 flex flex-col gap-4">
          {/* Order items */}
          <div className="flex flex-col gap-4">
            {cart.map((item) => (
              <div key={item.id} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-12 h-12 object-contain bg-gray-100 rounded"
                  />
                  <span className="text-sm">{item.name}</span>
                </div>
                <span className="text-sm font-medium">
                  ${item.price * item.quantity}
                </span>
              </div>
            ))}
          </div>

          {/* Divider */}
          <div className="border-t border-gray-200 pt-4 flex flex-col gap-3">
            {/* Subtotal */}
            <div className="flex justify-between text-sm">
              <span>Subtotal</span>
              <span>${cartTotal}</span>
            </div>
            <div className="border-t border-gray-200" />

            {/* Shipping */}
            <div className="flex justify-between text-sm">
              <span>Shipping</span>
              <span className="text-green-500 font-medium">Free</span>
            </div>
            <div className="border-t border-gray-200" />

            {/* Total */}
            <div className="flex justify-between text-sm font-semibold">
              <span>Total</span>
              <span>${cartTotal}</span>
            </div>
          </div>

          {/* Payment methods */}
          <div className="flex flex-col gap-3 mt-2">
            {/* Bank */}
            <label className="flex items-center justify-between cursor-pointer">
              <div className="flex items-center gap-2">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="bank"
                  checked={form.paymentMethod === "bank"}
                  onChange={handleChange}
                  className="accent-red-500"
                />
                <span className="text-sm">Bank</span>
              </div>
              {/* Card logos */}
              <div className="flex items-center gap-1">
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/0/04/Visa.svg"
                  alt="Visa"
                  className="h-5 w-auto"
                />
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg"
                  alt="Mastercard"
                  className="h-5 w-auto"
                />
              </div>
            </label>

            {/* Cash on delivery */}
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="paymentMethod"
                value="cash"
                checked={form.paymentMethod === "cash"}
                onChange={handleChange}
                className="accent-red-500"
              />
              <span className="text-sm">Cash on delivery</span>
            </label>
          </div>

          {/* Coupon + Place Order */}
          <div className="flex gap-2 mt-2">
            <input
              type="text"
              name="coupon"
              value={form.coupon}
              onChange={handleChange}
              placeholder="Coupon Code"
              className="flex-1 border border-gray-300 rounded px-3 py-2 text-sm outline-none"
            />
            <button className="bg-red-500 text-white px-4 py-2 rounded text-sm hover:bg-red-600 transition">
              Apply Coupon
            </button>
          </div>

          <button
            onClick={handlePlaceOrder}
            className="w-full bg-red-500 text-white py-3 rounded hover:bg-red-600 transition text-sm font-medium mt-2"
          >
            Place Order
          </button>
        </div>
      </div>
    </div>
  );
}
