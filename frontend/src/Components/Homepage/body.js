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

    <h1 className="font-display text-5xl md:text-6xl font-bold leading-[1.05] text-slate-900 mb-5">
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
        className="mx-4 md:mx-12 lg:mx-24 my-16 grid items-center gap-10 rounded-3xl bg-[#0B1220] px-6 py-16 text-white shadow-xl md:grid-cols-2 md:px-14"
      >
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-orange-400">About</p>
          <h2 className="font-display mt-3 mb-6 text-4xl font-bold md:text-5xl">About DevConnect</h2>
          <p className="mb-8 text-lg leading-relaxed text-slate-300">
            DevConnect is an innovative platform designed to help developers connect, collaborate, and form teams for
            hackathons and coding contests. Whether you're a beginner or an expert, DevConnect makes it easy to find team
            members with similar interests, communicate through chat, and share resources for successful projects.
          </p>
          <button className="rounded-full bg-orange-700 px-8 py-3 font-semibold text-white transition hover:bg-orange-600 hover:scale-105">
            Learn More
          </button>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {[
            [UsersRound, 'Find teammates'],
            [MessageCircle, 'Chat live'],
            [Share2, 'Share resources'],
            [Trophy, 'Join hackathons'],
          ].map(([Icon, label]) => (
            <div key={label} className="flex flex-col gap-3 rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-md">
              <Icon className="h-8 w-8 text-orange-400" strokeWidth={1.8} />
              <p className="font-semibold">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Services & Features */}
      <section className="mx-4 md:mx-12 lg:mx-20 my-16 px-2 md:px-6">
        <div className="container mx-auto max-w-6xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-orange-700">What you get</p>
          <h2 className="font-display mt-2 text-4xl font-bold text-[#0B1220] md:text-5xl">Our Services &amp; Features</h2>
          <p className="mt-3 mb-10 max-w-xl text-lg text-slate-600">
            Everything you need to connect, collaborate, and grow as a developer.
          </p>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              [UserRound, 'Profile Creation', 'Customize your profile with skills, interests, and experiences, making it easier for others to connect with you.', 'text-orange-700 bg-orange-100'],
              [MessageCircle, 'Real-Time Chat', 'Chat live with teammates, share resources, and keep project discussions centralized and accessible.', 'text-teal-700 bg-teal-100'],
              [Trophy, 'Hackathons & Events', 'Browse upcoming events, join teams, and stay updated on important dates and deadlines.', 'text-pink-700 bg-pink-100'],
              [Share2, 'Resource Sharing', 'Easily share links, code snippets, documents, and other resources with teammates.', 'text-green-700 bg-green-100'],
              [UsersRound, 'Team Formation', 'Find compatible team members based on skills and project interests, ensuring strong and effective teams.', 'text-indigo-700 bg-indigo-100'],
              [ChartNoAxesCombined, 'Project Insights', 'Gain valuable insights into your projects with stats, feedback, and guidance from experts.', 'text-amber-700 bg-amber-100'],
            ].map(([Icon, title, text, tone]) => (
              <div
                key={title}
                className="rounded-3xl border border-white/80 border-t-4 border-t-orange-700 bg-white/70 p-8 shadow-lg backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
              >
                <div className={`mb-5 flex h-14 w-14 items-center justify-center rounded-2xl ${tone}`}>
                  <Icon className="h-7 w-7" strokeWidth={1.8} />
                </div>
                <h3 className="font-display mb-2 text-2xl font-bold text-[#0B1220]">{title}</h3>
                <p className="leading-relaxed text-slate-600">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="mx-4 md:mx-12 lg:mx-24 my-16">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-orange-700">Community stories</p>
        <h2 className="font-display mt-2 mb-10 text-4xl font-bold text-[#0B1220] md:text-5xl">What Our Users Say</h2>
        <div className="grid gap-6 md:grid-cols-[1.4fr_1fr]">
          <div className="flex min-h-[320px] flex-col justify-between gap-8 rounded-3xl bg-[#1C1410] p-8 text-white shadow-xl md:p-12">
            <p className="font-display text-2xl font-semibold leading-snug md:text-3xl">
              “DevConnect helped me find the perfect team for my hackathon. The experience was seamless and fun!”
            </p>
            <p className="font-semibold text-orange-300">Arav T.</p>
          </div>
          <div className="flex flex-col justify-between gap-8 rounded-3xl border border-white/80 bg-white/70 p-8 shadow-lg backdrop-blur-md">
            <p className="text-lg leading-relaxed text-slate-700">
              “The real-time chat and resource sharing features are game-changers for remote team collaboration.”
            </p>
            <p className="font-semibold text-[#0B1220]">Sam K.</p>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="mx-4 md:mx-12 lg:mx-24 my-16 rounded-3xl bg-orange-700 px-6 py-20 text-center text-white shadow-xl">
        <h2 className="font-display mx-auto mb-4 max-w-2xl text-4xl font-bold leading-tight md:text-5xl">
          Your next great project starts with a teammate.
        </h2>
        <p className="mb-8 text-lg text-orange-100">Collaborate with talented developers and turn your ideas into reality!</p>
        <button
          onClick={openModal}
          className="rounded-full bg-white px-8 py-3 font-semibold text-[#0B1220] shadow-lg transition hover:bg-[#0B1220] hover:text-white"
        >
          Join Now
        </button>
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
