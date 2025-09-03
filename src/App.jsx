import React, { useState } from "react";

const App = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);

  const navItems = ["Home", "Features", "Community", "Blog", "Pricing"];
  const totalSlides = 3;

  return (
    <>
      {/* Header */}
      <header className="flex items-center justify-around border-b border-gray-200 px-8 py-4 bg-white relative">
        {/* Logo */}
        <div className="flex items-center">
          <img src="/Icon.png" alt="Nexcent Logo" className="h-7 mr-5" />
          <span className="font-semibold text-lg text-gray-800">Nexcent</span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10">
          <nav>
            <ul className="flex items-center gap-10 list-none m-0 p-0">
              {navItems.map((item, index) => (
                <li key={index}>
                  <a
                    href="#"
                    className="text-gray-800 font-medium text-[15px] hover:text-[#4CAF50] transition-colors duration-200">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <button className="bg-gradient-to-r from-[#22C55E] to-[#16A34A] hover:opacity-90 text-white px-6 py-3 rounded-md shadow-md transition">
            Register Now →
          </button>
        </div>

        {/* Hamburger Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden flex flex-col justify-between w-7 h-5 bg-transparent border-none cursor-pointer">
          <span className="block h-[3px] w-full bg-gray-800 rounded"></span>
          <span className="block h-[3px] w-full bg-gray-800 rounded"></span>
          <span className="block h-[3px] w-full bg-gray-800 rounded"></span>
        </button>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="absolute top-full left-0 right-0 bg-white border-t border-gray-200 p-4 flex flex-col gap-4 z-50">
            {navItems.map((item, i) => (
              <a
                key={i}
                href="#"
                className="text-gray-800 text-base font-medium hover:text-indigo-600 transition-colors duration-200">
                {item}
              </a>
            ))}
            <button className="bg-gradient-to-r from-[#22C55E] to-[#16A34A] hover:opacity-90 text-white px-5 py-2 rounded-md shadow-md transitiontext-sm font-medium">
              Register Now →
            </button>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="flex flex-wrap items-center justify-around px-8 py-16 bg-[#F5F7FA]">
        {/* Left Side Text */}
        <div>
          <h1 className="text-4xl font-bold text-[#4D4D4D]">
            Lessons and insights <br />
            <span className="bg-gradient-to-r from-[#22C55E] to-[#16A34A] bg-clip-text text-transparent">
              from 8 years
            </span>
          </h1>
          <p className="text-sm text-gray-500 mb-5">
            Where to grow your business as a photographer: site or social media?
          </p>
          <button className="bg-gradient-to-r from-[#22C55E] to-[#16A34A] hover:opacity-90 text-white px-6 py-3 rounded-md shadow-md transition">
            Register
          </button>
        </div>

        {/* Right Side Image */}
        <div className="mt-8">
          <img
            src="/Illustration.png"
            alt="illustration"
            className="max-w-full h-auto"
          />
        </div>
      </section>

      {/* Carousel Dots */}
      <div className="flex justify-center items-center gap-3 py-5 bg-[#F5F7FA]">
        {Array.from({ length: totalSlides }).map((_, index) => (
          <span
            key={index}
            onClick={() => setActiveSlide(index)}
            className={`w-3 h-3 rounded-full cursor-pointer border-2 border-green-500 transition-all duration-300 ${
              activeSlide === index ? "bg-gradient-to-r from-[#22C55E] to-[#16A34A]" : "bg-transparent"
            }`}></span>
        ))}
      </div>

      {/* Client Section */}
      <div className="text-center py-10">
        <h1 className="font-semibold text-[#4D4D4D] text-2xl">Our Clients</h1>
        <p className="mt-2 text-gray-500">
          We have been working with some Fortune 500+ clients
        </p>
        <img
          className="mx-auto  mt-4"
          src="/client-logos.png"
          alt="Client Logos"
        />
      </div>

      {/* Community Section */}
      <div className="text-center py-10">
        <h1 className="font-semibold text-[#4D4D4D] text-2xl">
          Manage your entire community <br />
          in a single system
        </h1>
        <p className="mt-2 text-gray-500">
          Connect with like-minded individuals and grow together
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 py-10 px-4 max-w-7xl mx-auto">
        {/* Card 1 */}
        <div className="flex flex-col items-center text-center border border-gray-100 shadow-md rounded-lg p-6 bg-white">
          <img
            src="/Icon (1).png"
            alt="Community Illustration"
            className="mb-4"
          />
          <h1 className="font-semibold text-[#4D4D4D] text-lg">
            Membership <br /> Organisations
          </h1>
          <p className="text-[#4D4D4D] text-sm mt-2">
            Our membership management <br /> software provides full automation
            of <br /> membership renewals and payments
          </p>
        </div>

        {/* Card 2 */}
        <div className="flex flex-col items-center text-center border border-gray-100 shadow-md rounded-lg p-6 bg-white">
          <img
            src="/Icon (2).png"
            alt="Community Illustration"
            className="mb-4"
          />
          <h1 className="font-semibold text-[#4D4D4D] text-lg">
            National <br /> Associations
          </h1>
          <p className="text-[#4D4D4D] text-sm mt-2">
            Our membership management <br /> software provides full automation
            of <br /> membership renewals and payments
          </p>
        </div>

        {/* Card 3 */}
        <div className="flex flex-col items-center text-center border border-gray-100 shadow-md rounded-lg p-6 bg-white">
          <img
            src="/Icon (3).png"
            alt="Community Illustration"
            className="mb-4"
          />
          <h1 className="font-semibold text-[#4D4D4D] text-lg">
            Clubs And <br /> Groups
          </h1>
          <p className="text-[#4D4D4D] text-sm mt-2">
            Our membership management <br /> software provides full automation
            of <br /> membership renewals and payments
          </p>
        </div>
      </div>

      {/* Body Section */}
      <section className="px-6 md:px-12 lg:px-20 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          {/* Left Side Image */}
          <div className="flex justify-center md:justify-start">
            <img
              src="/Frame 35.png"
              alt="illustration"
              className="max-w-full h-auto"
            />
          </div>
          {/* Right Side Text */}
          <div className="text-center md:text-left">
            <h1 className="text-2xl md:text-4xl font-bold text-[#4D4D4D] mb-4">
              The unseen of spending three <br className="hidden md:block" />{" "}
              years at Pixelgrade
            </h1>
            <p className="text-sm md:text-base text-gray-500 mb-6 leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed sit
              amet justo ipsum. Sed accumsan quam vitae est varius fringilla.
              Pellentesque placerat vestibulum lorem sed porta. Nullam mattis
              tristique iaculis. Nullam pulvinar sit amet risus pretium auctor.
              Etiam quis massa pulvinar, aliquam quam vitae, tempus sem. Donec
              elementum pulvinar odio.
            </p>
            <button className="bg-gradient-to-r from-[#22C55E] to-[#16A34A] hover:opacity-90 text-white px-6 py-3 rounded-md shadow-md transition">
              Learn More
            </button>
          </div>
        </div>
      </section>

      {/* Achievement Section */}
      <section className="bg-[#F5F7FA] px-6 md:px-12 lg:px-20 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          {/* Left Side Text */}
          <div className="text-center md:text-left">
            <h1 className="text-2xl md:text-4xl font-bold text-[#4D4D4D] mb-4">
              Helping a local <br />
              <span className="bg-gradient-to-r from-[#22C55E] to-[#16A34A] bg-clip-text text-transparent">business reinvent itself</span>
            </h1>
            <p className="text-sm md:text-base text-gray-500">
              We reached here with our hard work and dedication
            </p>
          </div>

          {/* Right Side Image */}
          <div className="flex justify-center items-center md:justify-end">
            <img src="/Counts.png" alt="Counts" className="max-w-full h-auto" />
          </div>
        </div>
      </section>

      {/* Calendar Section */}
      <section className=" px-6 md:px-12 lg:px-20 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          {/* Right Side Image */}
          <div className="flex justify-center items-center md:justify-end">
            <img src="/pana.png" alt="Calendar" className="max-w-full h-auto" />
          </div>

          {/* Left Side Text */}
          <div className="text-center md:text-left">
            <h1 className="text-1xl md:text-3xl font-bold text-[#4D4D4D] mb-4">
              How to design your site footer like <br /> we did
            </h1>
            <p className="text-sm md:text-sm text-gray-500">
              Donec a eros justo. Fusce egestas tristique ultrices. Nam tempor,
              augue nec tincidunt molestie, massa nunc varius arcu, at
              scelerisque elit erat a magna. Donec quis erat at libero ultrices
              mollis. In hac habitasse platea dictumst. Vivamus vehicula leo
              dui, at porta nisi facilisis finibus. In euismod augue vitae nisi
              ultricies, non aliquet urna tincidunt. Integer in nisi eget nulla
              commodo faucibus efficitur quis massa. Praesent felis est, finibus
              et nisi ac, hendrerit venenatis libero. Donec consectetur faucibus
              ipsum id gravida.
            </p>
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section className="bg-white px-6 md:px-12 lg:px-20 py-16">
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-2xl md:text-3xl font-bold text-[#4D4D4D] mb-4">
            Caring is the new marketing
          </h2>
          <p className="text-gray-500 text-sm md:text-base max-w-2xl mx-auto">
            The Nextcent blog is the best place to read about the latest
            membership insights, <br /> trends and more. See who's joining the
            community, read about how our community <br /> are increasing their
            membership income and lot's more.​
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {/* Card 1 */}
          <div className="w-full">
            <div className="relative bg-white rounded-lg shadow-md overflow-hidden">
              <img
                src="/image 18.png"
                alt="Blog 1"
                className="w-full h-56 object-cover"
              />
            </div>
            {/* Text Card */}
            <div className="relative -mt-12 h-39 mx-4 bg-white rounded-lg shadow-lg p-6 text-center">
              <h3 className="text-[#4D4D4D] font-semibold text-base mb-3">
                Creating Streamlined <br /> Safeguarding Processes with <br />{" "}
                OneRen
              </h3>
              <a
                href="#"
                className="bg-gradient-to-r from-[#22C55E] to-[#16A34A] bg-clip-text text-transparent font-medium text-sm hover:underline">
                Read more →
              </a>
            </div>
          </div>

          {/* Card 2 */}
          <div className="w-full">
            <div className="relative bg-white rounded-lg shadow-md overflow-hidden">
              <img
                src="/image 19.png"
                alt="Blog 2"
                className="w-full h-56 object-cover"
              />
            </div>
            {/* Text Card */}
            <div className="relative -mt-12 mx-4 bg-white rounded-lg shadow-lg p-6 text-center">
              <h3 className="text-[#4D4D4D] font-semibold text-base mb-3">
                What are your safeguarding responsibilities and how can <br />
                you manage them?
              </h3>
              <a
                href="#"
                className="bg-gradient-to-r from-[#22C55E] to-[#16A34A] bg-clip-text text-transparent font-medium text-sm hover:underline">
                Read more →
              </a>
            </div>
          </div>

          {/* Card 3 */}
          <div className="w-full">
            <div className="relative bg-white rounded-lg shadow-md overflow-hidden">
              <img
                src="/image 20.png"
                alt="Blog 3"
                className="w-full h-56 object-cover"
              />
            </div>
            {/* Text Card */}
            <div className="relative h-39 -mt-12 mx-4 bg-white rounded-lg shadow-lg p-6 text-center">
              <h3 className="text-[#4D4D4D] font-semibold text-base mb-3">
                Revamping the Membership <br /> Model with Triathlon <br />{" "}
                Australia
              </h3>
              <a
                href="#"
                className="bg-gradient-to-r from-[#22C55E] to-[#16A34A] bg-clip-text text-transparent font-medium text-sm hover:underline">
                Read more →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-[#22C55E]/10 to-[#16A34A]/10 text-center py-16">
        <h2 className="text-3xl md:text-4xl font-semibold text-[#4D4D4D] mb-6">
          Pellentesque suscipit <br /> fringilla libero eu.
        </h2>
        <button className="bg-gradient-to-r from-[#22C55E] to-[#16A34A] text-white px-7 py-3 rounded-md shadow-lg hover:opacity-90">
          Get a Demo →
        </button>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-[#1E293B] to-[#14532D] text-gray-300 px-6 md:px-12 lg:px-20 py-12">
        <div className="flex flex-col lg:flex-row justify-between items-start gap-30">
          <div className="flex flex-col max-w-xs">
            <h3 className="text-white text-lg font-bold mb-4 flex items-center gap-2">
              <img src="/Icon.png" alt="Logo" className="h-6" /> Nexcent
            </h3>
            <p className="text-sm mb-6">
              Copyright © 2023 Landify UI Kit. <br /> All rights reserved
            </p>
            <div className="flex gap-4">
              <a href="#">
                <img src="/Social Icons(3).png" alt="ig" className="h-7 w-7" />
              </a>
              <a href="#">
                <img src="/Social Icons(2).png" alt="fb" className="h-7 w-7" />
              </a>
              <a href="#">
                <img src="/Social Icons(1).png" alt="tw" className="h-7 w-7" />
              </a>
              <a href="#">
                <img src="/Social Icons.png" alt="yt" className="h-7 w-7" />
              </a>
            </div>
          </div>
          <div className="flex flex-wrap lg:flex-nowrap justify-around gap-12 flex-1">
            {/* Company */}
            <div>
              <h4 className="text-white font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#">About us</a>
                </li>
                <li>
                  <a href="#">Blog</a>
                </li>
                <li>
                  <a href="#">Contact us</a>
                </li>
                <li>
                  <a href="#">Pricing</a>
                </li>
                <li>
                  <a href="#">Testimonials</a>
                </li>
              </ul>
            </div>

            {/* Support */}
            <div>
              <h4 className="text-white font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#">Help center</a>
                </li>
                <li>
                  <a href="#">Terms of service</a>
                </li>
                <li>
                  <a href="#">Legal</a>
                </li>
                <li>
                  <a href="#">Privacy policy</a>
                </li>
                <li>
                  <a href="#">Status</a>
                </li>
              </ul>
            </div>

            {/* Newsletter */}
            <div>
              <h4 className="text-white font-semibold mb-4">Stay up to date</h4>
              <div className="flex items-center bg-[#37474F] rounded-md overflow-hidden">
                <input
                  type="email"
                  placeholder="Your email address"
                  className="w-full px-3 py-2 bg-transparent text-sm focus:outline-none"
                />
                <button className="bg-gradient-to-r from-[#22C55E] to-[#16A34A] hover:opacity-90 text-white px-4 py-2 text-sm">
                  ➜
                </button>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default App;
