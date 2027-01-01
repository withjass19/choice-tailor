import { useState } from "react";
import {
  Search,
  CheckCircle2,
  ClipboardCheck,
  Scissors,
  ShieldCheck,
  Truck,
  PackageCheck,
  MapPin,
  Phone,
  Calendar,
  ArrowRight,
  MessageCircle,
  Copy,
  Check,
} from "lucide-react";
import { IoAirplane } from "react-icons/io5";

// Mock order data (baad mein aap isse API/useAuth se replace kar sakte hain)
const MOCK_ORDER = {
  id: "CT-2027-8492",
  placedDate: "28 Dec 2026",
  estimatedDelivery: "05 Jan 2027",
  currentStep: 3, // 0 to 5 index (3 = Quality Check)
  statusText: "In Quality Check",
  courier: "BlueDart Air Express",
  trackingNumber: "BD904827163IN",
  deliveryAddress: {
    name: "Jaspreet Singh",
    address: "HQ Western Air Command, Subroto Park, New Delhi - 110010",
    phone: "+91 98765 43210",
  },
  items: [
    {
      name: "Men's Flying Overall – Dark Blue",
      size: "Custom Profile (Summer Uniform)",
      qty: 1,
      price: 4250,
    },
    {
      name: "Air Force Style Half Sleeve Uniform",
      size: "Custom Profile (Summer Uniform)",
      qty: 1,
      price: 1800,
    },
  ],
  timeline: [
    {
      title: "Order Placed",
      desc: "Order received & confirmed",
      date: "28 Dec, 11:30 AM",
      icon: ClipboardCheck,
    },
    {
      title: "Measurement Verified",
      desc: "Checked by master tailor",
      date: "28 Dec, 04:15 PM",
      icon: ShieldCheck,
    },
    {
      title: "Stitching",
      desc: "Precision uniform tailoring",
      date: "30 Dec, 10:00 AM",
      icon: Scissors,
    },
    {
      title: "Quality Check",
      desc: "Final inspection & pressing",
      date: "01 Jan, 11:45 AM",
      icon: CheckCircle2,
    },
    {
      title: "Shipped",
      desc: "Handed over to courier",
      date: "Pending",
      icon: Truck,
    },
    {
      title: "Delivered",
      desc: "Delivered to doorstep",
      date: "Expected 05 Jan",
      icon: PackageCheck,
    },
  ],
};

export default function TrackOrder() {
  const [query, setQuery] = useState("CT-2027-8492");
  const [order, setOrder] = useState(MOCK_ORDER);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const handleTrack = (e) => {
    e.preventDefault();
    if (!query.trim()) {
      setError("Please enter a valid Order ID or Phone Number.");
      return;
    }
    setError("");
    // Yahan apni API call lagayein: e.g., fetchOrderById(query)
    setOrder(MOCK_ORDER);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(order.trackingNumber);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const subtotal = order.items.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <main className="min-h-screen bg-[#f4f6fa] pb-16">
      {/* Hero / Search Header */}
      <section className="relative overflow-hidden bg-[#061735] px-4 py-14 text-white sm:px-6 lg:px-10">
        <div className="absolute inset-0 bg-gradient-to-r from-[#061735] via-[#0a224a] to-[#061735] opacity-95" />

        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#b89b3c]/40 bg-[#b89b3c]/10 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-[#d4a52f]">
            <IoAirplane className="text-sm" />
            Choice Tailor Order Tracking
          </div>

          <h1 className="mt-4 font-serif text-3xl font-bold sm:text-4xl lg:text-5xl">
            Track Every Step of{" "}
            <span className="text-[#d4a52f]">Your Order</span>
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-sm text-gray-300 sm:text-base">
            Enter your Order ID or registered phone number to check live stitching,
            quality inspection, and delivery status.
          </p>

          {/* Search Bar */}
          <form
            onSubmit={handleTrack}
            className="mx-auto mt-8 flex max-w-2xl flex-col gap-3 rounded-xl bg-white p-2 shadow-2xl sm:flex-row sm:items-center"
          >
            <div className="flex flex-1 items-center gap-3 px-3 py-2">
              <Search size={20} className="shrink-0 text-gray-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Enter Order ID (e.g. CT-2027-8492) or Phone"
                className="w-full bg-transparent text-sm font-medium text-[#061735] outline-none placeholder:text-gray-400"
              />
            </div>

            <button
              type="submit"
              className="flex items-center justify-center gap-2 rounded-lg bg-[#c89227] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#b08018]"
            >
              Track Order
              <ArrowRight size={17} />
            </button>
          </form>

          {error && <p className="mt-3 text-xs text-red-400">{error}</p>}
        </div>
      </section>

      {/* Main Content */}
      {order && (
        <section className="mx-auto mt-6 max-w-6xl space-y-6 px-4 sm:px-6 lg:px-8">
          {/* Top Order Status Summary Card */}
          <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-md sm:p-7">
            <div className="flex flex-col gap-4 border-b border-gray-100 pb-5 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Order ID
                </p>
                <div className="mt-1 flex flex-wrap items-center gap-3">
                  <h2 className="font-serif text-2xl font-bold text-[#061735]">
                    #{order.id}
                  </h2>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#fef7e6] px-3 py-1 text-xs font-bold text-[#b08018] ring-1 ring-[#d4a52f]/30">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-[#c89227]" />
                    {order.statusText}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap gap-6 text-sm">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f4f1eb] text-[#b08018]">
                    <Calendar size={18} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Order Placed</p>
                    <p className="font-bold text-[#061735]">{order.placedDate}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f4f1eb] text-[#b08018]">
                    <Truck size={18} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Estimated Delivery</p>
                    <p className="font-bold text-[#061735]">
                      {order.estimatedDelivery}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* 6-Step Progress Bar (Same as Home Page) */}
            <div className="mt-8">
              <div className="relative hidden grid-cols-6 gap-2 md:grid">
                {/* Connecting Background Line */}
                <div className="absolute left-[8%] right-[8%] top-6 h-0.5 bg-gray-200" />
                {/* Active Gold Line */}
                <div
                  className="absolute left-[8%] top-6 h-0.5 bg-[#c89227] transition-all duration-500"
                  style={{
                    width: `${(order.currentStep / (order.timeline.length - 1)) * 84}%`,
                  }}
                />

                {order.timeline.map((step, index) => {
                  const Icon = step.icon;
                  const isCompleted = index < order.currentStep;
                  const isCurrent = index === order.currentStep;

                  return (
                    <div key={step.title} className="relative z-10 text-center">
                      <div
                        className={`mx-auto flex h-12 w-12 items-center justify-center rounded-full border-2 transition ${
                          isCompleted
                            ? "border-[#c89227] bg-[#c89227] text-white"
                            : isCurrent
                            ? "border-[#c89227] bg-[#061735] text-[#d4a52f] ring-4 ring-[#d4a52f]/25"
                            : "border-gray-300 bg-white text-gray-400"
                        }`}
                      >
                        <Icon size={20} />
                      </div>

                      <h3
                        className={`mt-3 text-xs font-bold ${
                          isCompleted || isCurrent
                            ? "text-[#061735]"
                            : "text-gray-400"
                        }`}
                      >
                        {step.title}
                      </h3>
                      <p className="mt-0.5 text-[11px] text-gray-500">
                        {step.date}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* Mobile Vertical Timeline */}
              <div className="space-y-4 md:hidden">
                {order.timeline.map((step, index) => {
                  const Icon = step.icon;
                  const isCompleted = index < order.currentStep;
                  const isCurrent = index === order.currentStep;

                  return (
                    <div key={step.title} className="flex items-start gap-4">
                      <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 ${
                          isCompleted
                            ? "border-[#c89227] bg-[#c89227] text-white"
                            : isCurrent
                            ? "border-[#c89227] bg-[#061735] text-[#d4a52f]"
                            : "border-gray-200 bg-white text-gray-400"
                        }`}
                      >
                        <Icon size={18} />
                      </div>
                      <div className="flex-1 border-b border-gray-100 pb-3">
                        <div className="flex items-center justify-between">
                          <h3
                            className={`text-sm font-bold ${
                              isCompleted || isCurrent
                                ? "text-[#061735]"
                                : "text-gray-400"
                            }`}
                          >
                            {step.title}
                          </h3>
                          <span className="text-[11px] text-gray-500">
                            {step.date}
                          </span>
                        </div>
                        <p className="text-xs text-gray-500">{step.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Lower 2-Column Grid */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {/* Left: Order Items */}
            <div className="space-y-6 lg:col-span-2">
              <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
                <h3 className="font-serif text-xl font-bold text-[#061735]">
                  Uniforms & Items
                </h3>

                <div className="mt-4 divide-y divide-gray-100">
                  {order.items.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex flex-col justify-between gap-2 py-4 sm:flex-row sm:items-center"
                    >
                      <div>
                        <p className="font-bold text-[#061735]">{item.name}</p>
                        <p className="mt-0.5 text-xs text-gray-500">
                          {item.size} • Qty: {item.qty}
                        </p>
                      </div>
                      <p className="text-base font-bold text-[#b08018]">
                        ₹{item.price.toLocaleString("en-IN")}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-2 flex items-center justify-between border-t border-gray-200 pt-4">
                  <span className="text-sm font-bold text-[#061735]">
                    Total Amount
                  </span>
                  <span className="text-lg font-bold text-[#061735]">
                    ₹{subtotal.toLocaleString("en-IN")}
                  </span>
                </div>
              </div>
            </div>

            {/* Right: Delivery & Support Details */}
            <div className="space-y-6">
              {/* Courier Info */}
              <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                <h3 className="font-serif text-lg font-bold text-[#061735]">
                  Shipment Details
                </h3>
                <div className="mt-3 space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Courier Partner</span>
                    <span className="font-semibold text-[#061735]">
                      {order.courier}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-500">AWB / Tracking ID</span>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex items-center gap-1 font-mono text-xs font-bold text-[#b08018] hover:underline"
                    >
                      {order.trackingNumber}
                      {copied ? <Check size={14} /> : <Copy size={14} />}
                    </button>
                  </div>
                </div>
              </div>

              {/* Delivery Address */}
              <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                <h3 className="font-serif text-lg font-bold text-[#061735]">
                  Delivery Address
                </h3>
                <div className="mt-3 space-y-2 text-sm text-gray-600">
                  <p className="font-bold text-[#061735]">
                    {order.deliveryAddress.name}
                  </p>
                  <p className="flex items-start gap-2">
                    <MapPin size={16} className="mt-0.5 shrink-0 text-[#b08018]" />
                    {order.deliveryAddress.address}
                  </p>
                  <p className="flex items-center gap-2">
                    <Phone size={16} className="shrink-0 text-[#b08018]" />
                    {order.deliveryAddress.phone}
                  </p>
                </div>
              </div>

              {/* WhatsApp Help Card */}
              <div className="rounded-2xl bg-[#061735] p-5 text-white shadow-sm">
                <h3 className="font-serif text-lg font-bold">
                  Need Help With Your Order?
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-gray-300">
                  Have a question about measurements or delivery? Reach our
                  tailoring team directly on WhatsApp.
                </p>
                <a
                  href="https://wa.me/919876543210"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-[#c89227] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#b08018]"
                >
                  <MessageCircle size={18} />
                  WhatsApp Support
                </a>
              </div>
            </div>
          </div>
        </section>
      )}
    </main>
  );
}