import React, { useRef,useState } from "react";
import Header from "./header";
import Footer from "./footer";
import ProfileForm from "../Profile/profileform";
      import {
  UserRound,
  MessageCircle,
  Trophy,
  Share2,
  UsersRound,
  ChartNoAxesCombined
} from "lucide-react";
function Body() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const aboutSectionRef = useRef(null);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  const scrollToAbout = () => {
    aboutSectionRef.current.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-cover bg-center bg-fixed bg-[#F4F1EA]" >
      <Header scrollToAbout={scrollToAbout} />
      <style>
        {`
          @keyframes typing {
            from { width: 0; }
            to { width: 100%; }
          }
          @keyframes blink {
            50% { border-color: transparent; }
          }
          .typing-animation {
            display: inline-block;
            white-space: nowrap;
            overflow: hidden;
            border-right: 3px solid;
            width: 100%;
            max-width: fit-content;
            animation: typing 3s steps(30, end) infinite alternate, blink 0.75s step-end infinite;
          }
        `}
      </style>

    {/* Main Section */}
<section className="relative mx-4 md:mx-12 lg:mx-24 my-16 min-h-[420px] flex items-center rounded-3xl overflow-hidden bg-[#f4f0e8] shadow-xl">
  {/* Background photo */}
  <img
    src="https://ik.imagekit.io/dyp7q5hzjq/preview%20(1).webp"
    alt="Developers collaborating"
    className="absolute inset-0 w-full h-full object-cover"
  />

  {/* Cream fade: solid on the left, transparent on the right */}
  <div className="absolute inset-0 bg-gradient-to-r from-[#f4f0e8] via-[#f4f0e8]/80 to-transparent" />

  {/* Content */}
  <div className="relative z-10 px-6 md:px-12 py-16 max-w-xl text-left">
    <p className="font-mono text-xs tracking-[0.2em] uppercase text-orange-700 mb-4">
      Collaborate &amp; Create
    </p>

    <h1 className="font-serif text-5xl md:text-6xl font-bold leading-[1.05] text-slate-900 mb-5">
      Welcome to DEV<span className="text-orange-700">Connect</span>
    </h1>

    <p className="font-sans text-lg text-slate-600 mb-8 max-w-md">
      Collaborate, create, and connect with fellow developers.
    </p>

    {/* Pill button group */}
    <div className="inline-flex items-center gap-1 rounded-full bg-white/70 backdrop-blur-md p-1.5 shadow-sm">
      <button
        onClick={openModal}
        className="rounded-full bg-[#0b1220] text-white text-sm font-semibold px-6 py-3 hover:bg-slate-800 transition"
      >
        Get Started
      </button>
      <button className="rounded-full text-sm font-semibold text-slate-900 px-5 py-3 hover:bg-black/5 transition">
        Find a team
      </button>
      <button className="rounded-full text-sm font-semibold text-slate-900 px-5 py-3 hover:bg-black/5 transition">
        Join a project
      </button>
    </div>
  </div>
</section>
      {/* About Section */}
     <section
  ref={aboutSectionRef}
  className="mx-4 md:mx-12 lg:mx-24 my-16 rounded-3xl overflow-hidden bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-900 py-20 px-6 shadow-xl"
>
  <div className="container mx-auto text-center">
    <h2 className="text-4xl font-bold text-white mb-6">
      About DevConnect
    </h2>

    <p className="text-blue-100 text-lg max-w-3xl mx-auto mb-8 leading-relaxed">
      DevConnect is an innovative platform designed to help developers
      connect, collaborate, and form teams for hackathons and coding contests.
      Whether you're a beginner or an expert, DevConnect makes it easy to find
      team members with similar interests, communicate through chat, and share
      resources for successful projects.
    </p>

    <button className="bg-white text-blue-700 font-semibold px-8 py-3 rounded-xl hover:bg-blue-50 hover:scale-105 shadow-lg transition-all duration-300">
      Learn More
    </button>
  </div>
</section>

      {/* Combined Services & Features Section */}



<section className="mx-4 md:mx-12 lg:mx-20 my-16 py-16 px-6 md:px-10 rounded-3xl bg-gradient-to-r from-blue-500 to-purple-500 shadow-xl">

  <div className="container mx-auto text-center text-white">

    <h2 className="text-4xl font-bold mb-4">
      Our Services & Features
    </h2>

    <p className="text-blue-50 mb-12 text-lg">
      Everything you need to connect, collaborate, and grow as a developer.
    </p>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">

      {/* Profile Creation */}
      <div className="bg-white p-8 rounded-2xl shadow-lg border border-white/50 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
        <UserRound className="w-12 h-12 mx-auto mb-5 text-blue-600" strokeWidth={1.8} />
        <h3 className="text-xl font-bold mb-3 text-blue-700">
          Profile Creation
        </h3>
        <p className="text-gray-600 leading-relaxed">
          Customize your profile with skills, interests, and experiences,
          making it easier for others to connect with you.
        </p>
      </div>

      {/* Real-Time Chat */}
      <div className="bg-white p-8 rounded-2xl shadow-lg border border-white/50 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
        <MessageCircle className="w-12 h-12 mx-auto mb-5 text-purple-600" strokeWidth={1.8} />
        <h3 className="text-xl font-bold mb-3 text-blue-700">
          Real-Time Chat
        </h3>
        <p className="text-gray-600 leading-relaxed">
          Chat live with teammates, share resources, and keep project
          discussions centralized and accessible.
        </p>
      </div>

      {/* Hackathons & Events */}
      <div className="bg-white p-8 rounded-2xl shadow-lg border border-white/50 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
        <Trophy className="w-12 h-12 mx-auto mb-5 text-yellow-500" strokeWidth={1.8} />
        <h3 className="text-xl font-bold mb-3 text-blue-700">
          Hackathons & Events
        </h3>
        <p className="text-gray-600 leading-relaxed">
          Browse upcoming events, join teams, and stay updated on
          important dates and deadlines.
        </p>
      </div>

      {/* Resource Sharing */}
      <div className="bg-white p-8 rounded-2xl shadow-lg border border-white/50 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
        <Share2 className="w-12 h-12 mx-auto mb-5 text-green-600" strokeWidth={1.8} />
        <h3 className="text-xl font-bold mb-3 text-blue-700">
          Resource Sharing
        </h3>
        <p className="text-gray-600 leading-relaxed">
          Easily share links, code snippets, documents, and other
          resources with teammates.
        </p>
      </div>

      {/* Team Formation */}
      <div className="bg-white p-8 rounded-2xl shadow-lg border border-white/50 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
        <UsersRound className="w-12 h-12 mx-auto mb-5 text-indigo-600" strokeWidth={1.8} />
        <h3 className="text-xl font-bold mb-3 text-blue-700">
          Team Formation
        </h3>
        <p className="text-gray-600 leading-relaxed">
          Find compatible team members based on skills and project
          interests, ensuring strong and effective teams.
        </p>
      </div>

      {/* Project Insights */}
      <div className="bg-white p-8 rounded-2xl shadow-lg border border-white/50 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
        <ChartNoAxesCombined className="w-12 h-12 mx-auto mb-5 text-pink-600" strokeWidth={1.8} />
        <h3 className="text-xl font-bold mb-3 text-blue-700">
          Project Insights
        </h3>
        <p className="text-gray-600 leading-relaxed">
          Gain valuable insights into your projects with stats,
          feedback, and guidance from experts.
        </p>
      </div>

    </div>
  </div>
</section>


      {/* Testimonials Section */}
      <section className="bg-gradient-to-b from-gray-100 to-white py-32">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-blue-700/90 mb-10">What Our Users Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="bg-indigo-100 p-6 rounded-lg shadow-lg hover:shadow-xl transition duration-300">
              <p className="text-lg text-gray-700 italic">"DevConnect helped me find the perfect team for my hackathon. The experience was seamless and fun!"</p>
              <h3 className="mt-4 font-semibold text-blue-700">- Arav T.</h3>
            </div>
            <div className="bg-indigo-100 p-6 rounded-lg shadow-lg hover:shadow-xl transition duration-300">
              <p className="text-lg text-gray-700 italic">"The real-time chat and resource sharing features are game-changers for remote team collaboration."</p>
              <h3 className="mt-4 font-semibold text-blue-700">- Sam K.</h3>
            </div>
          </div>
        </div>
      </section>
      
      {/* Call to Action */}
      <section className="bg-gradient-to-r from-blue-500 to-purple-500 text-white py-32 flex flex-col justify-center">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Join?</h2>
          <p className="text-lg mb-10">Collaborate with talented developers and turn your ideas into reality!</p>
          <button
            onClick={openModal}
            className="bg-white text-blue-600 font-semibold px-8 py-3 rounded-lg shadow-lg hover:bg-red-400/80 hover:text-white transition duration-300"
          >
            Join Now
          </button>
        </div>
      </section>

      {/* Modal for ProfileForm */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-gray-900 bg-opacity-75 flex justify-center items-center z-50">
          <div className="bg-white rounded-lg p-8 shadow-lg w-full max-w-lg relative">
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 text-gray-600 hover:text-gray-800"
            >
              &times;
            </button>
            <ProfileForm />
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}

export default Body;
