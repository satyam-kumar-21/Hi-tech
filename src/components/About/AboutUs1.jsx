import React from 'react';

const teamMembers = [
  {
    name: 'Ava Thompson',
    role: 'Lead Software Engineer',
    image: 'https://randomuser.me/api/portraits/women/44.jpg',
  },
  {
    name: 'Liam Patel',
    role: 'UI/UX Designer',
    image: 'https://randomuser.me/api/portraits/men/45.jpg',
  },
  {
    name: 'Sophia Chen',
    role: 'Product Manager',
    image: 'https://randomuser.me/api/portraits/women/46.jpg',
  },
  {
    name: 'Noah Kim',
    role: 'DevOps Engineer',
    image: 'https://randomuser.me/api/portraits/men/47.jpg',
  },
];

const AboutUs1 = () => {
  return (
    <section className="bg-gray-100 py-20 px-6 md:px-16">
      {/* Section: Company Intro */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h2 className="text-4xl font-bold text-gray-800 mb-4">About Hi-Tech Junction</h2>
        <p className="text-gray-600 text-lg">
          Hi-Tech Junction is a future-forward software development company committed to building powerful digital solutions
          that drive innovation and transform businesses globally. We specialize in web, mobile, and cloud-based technologies.
        </p>
      </div>

      {/* Section: Why We’re the Best */}
      <div className="grid md:grid-cols-3 gap-8 mb-20">
        <div className="bg-white shadow-md rounded-lg p-6 text-center hover:shadow-xl transition duration-300">
          <h3 className="text-xl font-semibold text-indigo-600 mb-2">Expert Team</h3>
          <p className="text-gray-600">
            Our developers, designers, and strategists are highly skilled professionals with years of experience in the tech industry.
          </p>
        </div>
        <div className="bg-white shadow-md rounded-lg p-6 text-center hover:shadow-xl transition duration-300">
          <h3 className="text-xl font-semibold text-indigo-600 mb-2">Cutting-Edge Technologies</h3>
          <p className="text-gray-600">
            We stay ahead of the curve by using the latest frameworks, tools, and development practices.
          </p>
        </div>
        <div className="bg-white shadow-md rounded-lg p-6 text-center hover:shadow-xl transition duration-300">
          <h3 className="text-xl font-semibold text-indigo-600 mb-2">Client-Centered Approach</h3>
          <p className="text-gray-600">
            Our solutions are tailored to meet client needs with a focus on efficiency, scalability, and growth.
          </p>
        </div>
      </div>

      {/* Section: Our Team */}
      <div className="text-center mb-12">
        <h3 className="text-3xl font-bold text-gray-800">Meet Our Team</h3>
        <p className="text-gray-500 mt-2">Our people are the heart of our innovation.</p>
      </div>
      <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8 mb-20">
        {teamMembers.map((member, idx) => (
          <div key={idx} className="text-center bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition duration-300">
            <img
              src={member.image}
              alt={member.name}
              className="w-24 h-24 mx-auto rounded-full mb-4 object-cover"
            />
            <h4 className="text-lg font-semibold text-gray-700">{member.name}</h4>
            <p className="text-sm text-indigo-500">{member.role}</p>
          </div>
        ))}
      </div>

      {/* Section: Mission & Vision */}
      <div className="grid md:grid-cols-2 gap-10 items-center">
        <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition duration-300">
          <h4 className="text-2xl font-bold text-indigo-600 mb-3">Our Mission</h4>
          <p className="text-gray-600">
            To deliver top-quality software solutions that empower businesses to achieve digital excellence and sustainable growth.
          </p>
        </div>
        <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition duration-300">
          <h4 className="text-2xl font-bold text-indigo-600 mb-3">Our Vision</h4>
          <p className="text-gray-600">
            To become a global leader in software innovation by building intelligent, scalable, and user-friendly technology.
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutUs1;
