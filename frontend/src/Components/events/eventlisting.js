
import React from 'react';

// Export events so Dashboard.js can reuse them
export const events = [
  {
    name: 'Global Hackathon 2024',
    date: 'March 15, 2024',
    location: 'Online',
    organizer: 'Tech World Inc.',
    eventType: 'Virtual',
    description: 'Join developers from around the world to solve real-world challenges in this 48-hour hackathon.',
    link: '//',
    image: 'https://media.istockphoto.com/id/1788126253/photo/developers-in-a-coworking-space.webp?a=1&b=1&s=612x612&w=0&k=20&c=HGz6ITE5WbqSMcAmeuiXSiIQycoWOT70hYFFYUPOJKc=',
  },
  {
    name: 'AI & Robotics Challenge',
    date: 'April 5, 2024',
    location: 'San Francisco, CA',
    organizer: 'Innovate Robotics',
    eventType: 'On-site',
    description: 'A challenge to push the limits of AI and robotics technology. Participants will build, test, and showcase their innovations.',
    link: '//',
    image: 'https://images.unsplash.com/photo-1638029202288-451a89e0d55f?w=800&auto=format&fit=crop&q=60',
  },
  {
    name: 'Web Development Sprint',
    date: 'May 22, 2024',
    location: 'New York, NY',
    organizer: 'DevConnect NYC',
    eventType: 'Hybrid',
    description: 'A 24-hour sprint focused on web technologies. Build applications and compete with top developers.',
    link: '//',
    image: 'https://plus.unsplash.com/premium_photo-1726754457459-d2dfa2e3a434?w=800&auto=format&fit=crop&q=60',
  },
];

const EventListings = () => {
  return (
    <div
      className="relative min-h-screen bg-cover bg-center bg-fixed px-4 py-16"
      style={{ backgroundImage: "url('https://ik.imagekit.io/dyp7q5hzjq/preview.webp')" }}
    >
      <div className="absolute inset-0 bg-[#F4F1EA]/75" />

      <div className="relative z-10 mx-auto max-w-6xl">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-orange-700">
          Events
        </p>

        <h2 className="font-display mt-2 mb-10 text-4xl font-bold text-[#0B1220] md:text-5xl">
          Upcoming Hackathons &amp; Contests
        </h2>

        <ul className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {events.map((event, index) => (
            <li key={index} className="flex flex-col gap-4">
              <div className="relative flex h-80 flex-col justify-end overflow-hidden rounded-3xl p-6 text-white shadow-xl">
                <img
                  src={event.image}
                  alt={event.name}
                  className="absolute inset-0 h-full w-full object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1220]/90 via-[#0B1220]/40 to-transparent" />

                <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1 font-mono text-xs font-bold text-[#0B1220]">
                  {event.eventType}
                </span>

                <h3 className="font-display relative text-3xl font-bold leading-tight">
                  {event.name}
                </h3>

                <p className="relative mt-1 text-sm text-white/80">
                  {event.date} · {event.location}
                </p>
              </div>

              <div className="rounded-3xl border border-white/80 bg-white/60 p-5 backdrop-blur-md">
                <p className="text-sm text-slate-600">
                  <strong className="text-[#0B1220]">Organizer:</strong> {event.organizer}
                </p>

                <p className="mt-2 text-slate-700">
                  {event.description}
                </p>

                <a
                  href={event.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-block rounded-full bg-orange-700 px-6 py-2.5 font-semibold text-white shadow-md transition hover:bg-orange-800"
                >
                  Register Here →
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default EventListings;
