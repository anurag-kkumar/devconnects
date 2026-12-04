
import React from "react";
import {
  PersonAdd as PersonAddIcon,
  CheckCircle as CheckCircleIcon,
  Done as DoneIcon,
  LocationOn as LocationIcon,
  GitHub as GitHubIcon,
  OpenInNew as OpenInNewIcon,
} from "@mui/icons-material";
import { Box } from "@mui/material";

// Gradient based on the developer's primary role or interests.
const TILES = {
  ml: "from-indigo-700 to-[#1E1B4B]",
  mobile: "from-pink-700 to-[#500724]",
  devops: "from-green-700 to-[#052E16]",
  backend: "from-teal-700 to-[#042F2E]",
  frontend: "from-orange-700 to-[#431407]",
  other: "from-slate-700 to-[#0B1220]",
};

const pickTile = (text = "") => {
  const t = String(text).toLowerCase();

  if (/machine|\bml\b|\bai\b|data/.test(t)) return TILES.ml;
  if (/mobile|android|ios|flutter/.test(t)) return TILES.mobile;
  if (/devops|cloud|aws|docker/.test(t)) return TILES.devops;
  if (/backend|server|node|java|api/.test(t)) return TILES.backend;
  if (/front|react|web|css|ui/.test(t)) return TILES.frontend;

  return TILES.other;
};

const toArray = (value) => {
  if (Array.isArray(value)) {
    return value.filter(Boolean);
  }

  if (typeof value === "string") {
    return value.split(",").map((item) => item.trim()).filter(Boolean);
  }

  return [];
};

const pill =
  "inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold shadow-md transition duration-300 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-70";

const UserCard = ({
  user,
  onConnect,
  onAccept,
  onRemove,
  isConnected = false,
  isRequested = false,
  isPending = false,
  showAcceptButton = false,
}) => {
  if (!user) return null;

  const interests = toArray(user.interest);
  const skills = [
    ...toArray(user.techSkills),
    ...toArray(user.programmingLanguages),
    ...toArray(user.frameworks),
    ...toArray(user.tools),
  ];

  // Remove duplicate skills.
  const uniqueSkills = [...new Set(skills)];

  const tileColor = pickTile(
    user.primaryRole || interests[0] || user.degree
  );

  const socialLinks = [
    { label: "GitHub", url: user.github, icon: <GitHubIcon fontSize="small" /> },
    { label: "LinkedIn", url: user.linkedin },
    { label: "Portfolio", url: user.portfolio },
  ].filter((item) => item.url);

  return (
    <Box className="group w-full overflow-hidden rounded-3xl border border-white/80 bg-white/80 shadow-lg backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl">

      {/* Profile header */}
      <div
        className={`relative flex min-h-64 flex-col items-center justify-end overflow-hidden bg-gradient-to-br ${tileColor} px-5 pb-6 pt-8 text-center text-white`}
      >
        {/* Decorative background */}
        <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full border border-white/10" />
        <div className="absolute -left-12 top-12 h-40 w-40 rounded-full border border-white/10" />

        {/* Profile image */}
        <img
          src={
            user.profilePicture ||
            user.avatar ||
            "https://images.unsplash.com/photo-1647684379498-4cdcc826556e?w=400&auto=format&fit=crop&q=80"
          }
          alt={user.name || "Developer profile"}
          onError={(e) => {
            e.currentTarget.src =
              "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80";
          }}
          className="relative mb-3 h-24 w-24 rounded-full border-4 border-white/40 object-cover shadow-xl"
        />

        <h3 className="relative text-2xl font-bold tracking-tight">
          {user.name || "Developer"}
        </h3>

        {user.username && (
          <p className="relative mt-1 text-sm text-white/75">
            @{user.username}
          </p>
        )}

        <p className="relative mt-1 text-sm text-white/85">
          {user.primaryRole || user.degree || "Developer"}
        </p>

        {user.location && (
          <p className="relative mt-2 flex items-center gap-1 text-xs text-white/70">
            <LocationIcon fontSize="inherit" />
            {user.location}
          </p>
        )}
      </div>

      {/* Developer details */}
      <div className="space-y-4 p-5">

        {/* Email */}
        <p className="break-all text-sm font-semibold text-orange-700">
          {user.email}
        </p>

        {/* Bio */}
        {user.bio && (
          <p className="line-clamp-3 text-sm leading-relaxed text-slate-600">
            {user.bio}
          </p>
        )}

        {/* Interests */}
        {interests.length > 0 && (
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-500">
              Interests
            </p>

            <div className="flex flex-wrap gap-2">
              {interests.map((interest, index) => (
                <span
                  key={`${interest}-${index}`}
                  className="rounded-full bg-orange-50 px-3 py-1 text-xs font-medium text-orange-800"
                >
                  {interest}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Technical skills */}
        <div>
          <p className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-500">
            Tech Stack
          </p>

          <div className="flex flex-wrap gap-2">
            {uniqueSkills.length > 0 ? (
              uniqueSkills.slice(0, 8).map((skill, index) => (
                <span
                  key={`${skill}-${index}`}
                  className="rounded-lg bg-[#ECE7DC] px-2.5 py-1 font-mono text-xs text-slate-800"
                >
                  {String(skill)}
                </span>
              ))
            ) : (
              <span className="text-sm text-slate-500">
                No skills listed
              </span>
            )}
          </div>

          {uniqueSkills.length > 8 && (
            <p className="mt-2 text-xs text-slate-500">
              +{uniqueSkills.length - 8} more skills
            </p>
          )}
        </div>

        {/* Experience level */}
        {user.experienceLevel && (
          <div className="flex items-center justify-between border-t border-slate-100 pt-3">
            <span className="text-sm text-slate-500">
              Experience
            </span>
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
              {user.experienceLevel}
            </span>
          </div>
        )}

        {/* Social links */}
        {socialLinks.length > 0 && (
          <div className="flex flex-wrap gap-3 border-t border-slate-100 pt-3">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 transition hover:text-orange-700"
              >
                {link.icon}
                {link.label}
                <OpenInNewIcon fontSize="inherit" />
              </a>
            ))}
          </div>
        )}

        {/* Resume */}
        {user.resume && (
          <a
            href={user.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-sm font-semibold text-orange-700 hover:text-orange-800"
          >
            View Resume
            <OpenInNewIcon fontSize="small" />
          </a>
        )}

        {/* Connection actions */}
        <div className="flex flex-wrap gap-3 border-t border-slate-100 pt-4">

          {isRequested ? (
            <button
              type="button"
              disabled
              className={`${pill} bg-orange-700 text-white`}
            >
              <PersonAddIcon fontSize="small" />
              Requested
            </button>
          ) : isPending && showAcceptButton ? (
            <>
              <button
                type="button"
                onClick={onAccept}
                className={`${pill} bg-green-700 text-white hover:bg-green-800`}
              >
                <DoneIcon fontSize="small" />
                Accept
              </button>

              <button
                type="button"
                onClick={onRemove}
                className={`${pill} border border-slate-300 bg-white text-slate-700 hover:bg-slate-50`}
              >
                Reject
              </button>
            </>
          ) : isConnected ? (
            <button
              type="button"
              onClick={onRemove}
              className={`${pill} border border-orange-700 bg-orange-50 text-orange-700 hover:bg-orange-100`}
            >
              Remove Connection
            </button>
          ) : isPending ? (
            <button
              type="button"
              disabled
              className={`${pill} bg-amber-600 text-white`}
            >
              <CheckCircleIcon fontSize="small" />
              Request Pending
            </button>
          ) : (
            <button
              type="button"
              onClick={onConnect}
              className={`${pill} bg-orange-700 text-white hover:bg-orange-800`}
            >
              <PersonAddIcon fontSize="small" />
              Connect
            </button>
          )}
        </div>
      </div>
    </Box>
  );
};

export default UserCard;
