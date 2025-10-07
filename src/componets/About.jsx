import React from 'react'

export default function About() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">
          About Us
        </h1>
        <div className="flex justify-center mb-8">
          <img
            src="https://plus.unsplash.com/premium_photo-1661347859297-859b8ae1d7c5?q=80&w=2098&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="Our Team"
            className="rounded-lg shadow-lg w-1/2"
          />
        </div>
        <p className="text-lg text-gray-700 mb-8">
          At Felix It's Shop, we believe in delivering quality products at
          affordable prices. Our team is passionate about curating the best
          deals for our customers.
        </p>
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">
          Our Mission
        </h2>
        <p className="text-lg text-gray-700 mb-8">
          Our mission is to provide a seamless shopping experience with a wide
          range of products, exceptional customer service, and exclusive
          discounts.
        </p>
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">
          Meet the Team
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="text-center">
            <img
              src="https://plus.unsplash.com/premium_photo-1689568126014-06fea9d5d341?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt="Team Member 1"
              className="rounded-full w-32 mx-auto mb-4"
            />
            <h3 className="font-semibold text-gray-800">John Doe</h3>
            <p className="text-gray-600">Founder & CEO</p>
          </div>
          <div className="text-center">
            <img
              src="https://plus.unsplash.com/premium_photo-1723489474086-72c7ace39d04?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt="Team Member 2"
              className="rounded-full w-32 mx-auto mb-4"
            />
            <h3 className="font-semibold text-gray-800">Jeeni Smith</h3>
            <p className="text-gray-600">Chief Operating Officer</p>
          </div>
          <div className="text-center">
            <img
              src="https://plus.unsplash.com/premium_photo-1706100745736-827d580245c5?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt="Team Member 3"
              className="rounded-full w-32 mx-auto mb-4"
            />
            <h3 className="font-semibold text-gray-800">Emily Johnson</h3>
            <p className="text-gray-600">Marketing Director</p>
          </div>
        </div>
      </div>
    </section>
  );
}
