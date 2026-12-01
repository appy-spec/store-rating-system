import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaBars,
  FaTimes,
  FaStore,
  FaStar,
  FaUsers,
  FaArrowRight,
  FaArrowLeft,
  FaShieldAlt,
  FaSearch,
} from "react-icons/fa";

import Button from "../../components/common/Button";
import Footer from "../../components/common/Footer";

function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      badge: "⭐ Trusted Store Rating Platform",
      title: (
        <>
          Discover.
          <br />
          Rate.
          <br />
          Trust.
        </>
      ),
      description:
        "Submit ratings for stores, explore customer experiences, and help build a trustworthy community for everyone.",
      button: "Get Started",
      icon: <FaStore />,
      cardTitle: "Discover Trusted Stores",
      cardDescription:
        "Find stores and explore what customers are saying about their experiences.",
      stats: [
        { value: "500+", label: "Registered Users", color: "indigo" },
        { value: "120+", label: "Stores", color: "green" },
        { value: "2500+", label: "Ratings", color: "yellow" },
        { value: "4.8★", label: "Average Rating", color: "red" },
      ],
    },
    {
      badge: "⭐ Your Opinion Matters",
      title: (
        <>
          Share.
          <br />
          Rate.
          <br />
          Inspire.
        </>
      ),
      description:
        "Share your shopping experiences by rating stores and helping other customers make better decisions.",
      button: "Start Rating",
      icon: <FaStar />,
      cardTitle: "Your Voice Makes a Difference",
      cardDescription:
        "Every rating helps customers understand store quality and service before making a decision.",
      stats: [
        { value: "5★", label: "Rating System", color: "yellow" },
        { value: "100%", label: "Customer Voice", color: "green" },
        { value: "Easy", label: "Rating Process", color: "indigo" },
        { value: "Free", label: "To Participate", color: "red" },
      ],
    },
    {
      badge: "⭐ Building a Better Community",
      title: (
        <>
          Connect.
          <br />
          Compare.
          <br />
          Choose.
        </>
      ),
      description:
        "Explore customer feedback, compare store ratings, and make smarter choices with a community built on trust.",
      button: "Join Community",
      icon: <FaUsers />,
      cardTitle: "A Community Built on Trust",
      cardDescription:
        "Bring customers and store owners together through transparent feedback and meaningful ratings.",
      stats: [
        { value: "Trusted", label: "Experiences", color: "indigo" },
        { value: "Secure", label: "Platform", color: "green" },
        { value: "Simple", label: "Navigation", color: "yellow" },
        { value: "Better", label: "Decisions", color: "red" },
      ],
    },
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide(
      (prev) => (prev - 1 + slides.length) % slides.length
    );
  };

  const slide = slides[currentSlide];

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 overflow-x-hidden">

      {/* Navbar */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="flex items-center justify-between py-4 sm:py-5">

            <Link to="/" className="min-w-0">
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-indigo-600 truncate">
                Store Rating System
              </h1>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden sm:flex items-center gap-3 lg:gap-4">
              <Link to="/login">
                <Button>Login</Button>
              </Link>

              <Link to="/signup">
                <Button variant="secondary">Register</Button>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="sm:hidden text-2xl text-indigo-600 p-2"
              aria-label="Toggle navigation"
              aria-expanded={menuOpen}
            >
              {menuOpen ? <FaTimes /> : <FaBars />}
            </button>

          </div>

          {/* Mobile Navigation */}
          {menuOpen && (
            <div className="sm:hidden border-t border-gray-200 py-4 flex flex-col gap-3">

              <Link
                to="/login"
                onClick={() => setMenuOpen(false)}
                className="w-full"
              >
                <div className="text-center bg-indigo-600 text-white py-3 rounded-lg font-medium">
                  Login
                </div>
              </Link>

              <Link
                to="/signup"
                onClick={() => setMenuOpen(false)}
                className="w-full"
              >
                <div className="text-center border border-indigo-600 text-indigo-600 py-3 rounded-lg font-medium">
                  Register
                </div>
              </Link>

            </div>
          )}

        </div>
      </nav>

      {/* Hero Slider */}
      
      <section className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-24">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">

          {/* Slide Content */}
          <div className="min-w-0">

            <span className="inline-flex items-center gap-2 bg-indigo-100 text-indigo-700 px-3 sm:px-4 py-2 rounded-full font-semibold text-xs sm:text-sm">
              {slide.badge}
            </span>

            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 mt-7 leading-tight">
              {slide.title}
            </h2>

            <p className="mt-6 sm:mt-8 text-base sm:text-lg lg:text-xl text-gray-600 leading-7 sm:leading-9 max-w-xl">
              {slide.description}
            </p>

            <div className="mt-8 sm:mt-10 flex flex-wrap gap-3 sm:gap-5">
              <Link to="/signup">
                <Button>{slide.button}</Button>
              </Link>

              <Link to="/login">
                <Button variant="secondary">Login</Button>
              </Link>
            </div>

            {/* Slide Controls */}
            <div className="mt-10 flex items-center gap-5">

              <button
                onClick={prevSlide}
                className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center text-gray-700 hover:bg-indigo-600 hover:text-white transition"
                aria-label="Previous slide"
              >
                <FaArrowLeft />
              </button>

              <div className="flex items-center gap-2">
                {slides.map((item, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    aria-label={`Go to slide ${index + 1}`}
                    className={`
                      h-2.5 rounded-full transition-all
                      ${
                        currentSlide === index
                          ? "w-9 bg-indigo-600"
                          : "w-2.5 bg-gray-300 hover:bg-indigo-400"
                      }
                    `}
                  />
                ))}
              </div>

              <button
                onClick={nextSlide}
                className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center text-gray-700 hover:bg-indigo-600 hover:text-white transition"
                aria-label="Next slide"
              >
                <FaArrowRight />
              </button>

              <span className="text-sm text-gray-500 font-medium">
                {currentSlide + 1} / {slides.length}
              </span>

            </div>

          </div>

          {/* Slide Statistics Card */}
          <div className="w-full min-w-0 bg-white rounded-2xl sm:rounded-3xl shadow-lg p-5 sm:p-7 lg:p-10">

            <div className="bg-indigo-50 rounded-2xl p-5 sm:p-7 mb-6">

              <div className="w-14 h-14 rounded-xl bg-indigo-600 text-white flex items-center justify-center text-2xl mb-4">
                {slide.icon}
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-gray-900">
                {slide.cardTitle}
              </h3>

              <p className="mt-3 text-sm sm:text-base text-gray-600 leading-7">
                {slide.cardDescription}
              </p>

            </div>

            <h3 className="text-lg font-bold text-gray-800 mb-5">
              Platform Highlights
            </h3>

            <div className="grid grid-cols-2 gap-3 sm:gap-5">

              {slide.stats.map((stat, index) => {
                const colors = {
                  indigo: "bg-indigo-50 text-indigo-600",
                  green: "bg-green-50 text-green-600",
                  yellow: "bg-yellow-50 text-yellow-600",
                  red: "bg-red-50 text-red-500",
                };

                return (
                  <div
                    key={index}
                    className={`${colors[stat.color]} rounded-xl sm:rounded-2xl p-4 sm:p-6`}
                  >
                    <h3 className="text-2xl sm:text-3xl font-bold">
                      {stat.value}
                    </h3>

                    <p className="mt-2 text-xs sm:text-sm text-gray-600">
                      {stat.label}
                    </p>
                  </div>
                );
              })}

            </div>

          </div>

        </div>
      </section>

      {/* Features Section */}
      <section className="bg-white py-14 sm:py-20">

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center mb-12">
            <span className="text-indigo-600 font-semibold text-sm">
              WHY CHOOSE US
            </span>

            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-3">
              Everything You Need in One Place
            </h2>

            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
              Discover stores, share experiences, and make better shopping
              decisions through customer feedback.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

            <div className="p-7 rounded-2xl bg-gray-50 border border-gray-100 hover:shadow-lg transition">
              <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center text-xl">
                <FaSearch />
              </div>

              <h3 className="text-xl font-bold mt-5">
                Discover Stores
              </h3>

              <p className="text-gray-600 mt-3 leading-7">
                Explore available stores and find information to help you
                make informed choices.
              </p>
            </div>

            <div className="p-7 rounded-2xl bg-gray-50 border border-gray-100 hover:shadow-lg transition">
              <div className="w-12 h-12 bg-yellow-100 text-yellow-600 rounded-xl flex items-center justify-center text-xl">
                <FaStar />
              </div>

              <h3 className="text-xl font-bold mt-5">
                Share Your Ratings
              </h3>

              <p className="text-gray-600 mt-3 leading-7">
                Rate your favorite stores and share your experiences with
                other customers.
              </p>
            </div>

            <div className="p-7 rounded-2xl bg-gray-50 border border-gray-100 hover:shadow-lg transition">
              <div className="w-12 h-12 bg-green-100 text-green-600 rounded-xl flex items-center justify-center text-xl">
                <FaShieldAlt />
              </div>

              <h3 className="text-xl font-bold mt-5">
                Build Trust
              </h3>

              <p className="text-gray-600 mt-3 leading-7">
                Help create a transparent community where customer feedback
                supports better decisions.
              </p>
            </div>

          </div>
        </div>
      </section>
     
      {/* Footer */}
      <Footer />

    </div>
  );
}

export default Home;
