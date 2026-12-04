
import React, { useEffect, useMemo, useState } from "react";

import {
  TextField,
  Box,
  Typography,
  InputAdornment,
  MenuItem,
} from "@mui/material";

import { Search as SearchIcon } from "@mui/icons-material";

import UserCard from "./UserCard";

import {
  getAllUsers,
  sendConnectionRequest,
  acceptConnectionRequest,
  removeConnectionRequest,
  getPendingRequests,
} from "./../../APIs/User.js";

// --------------------------------------------------
// Helper functions
// --------------------------------------------------

const getId = (value) => {
  if (!value) return "";

  if (typeof value === "object") {
    return String(value._id || value.id || "");
  }

  return String(value);
};

const toArray = (value) => {
  if (Array.isArray(value)) {
    return value.filter(Boolean);
  }

  if (typeof value === "string") {
    return value
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
  }

  return [];
};

const getUserSkills = (user) => [
  ...toArray(user.techSkills),
  ...toArray(user.programmingLanguages),
  ...toArray(user.frameworks),
  ...toArray(user.tools),
];

const getRequestFrom = (request) => getId(request?.from);
const getRequestTo = (request) => getId(request?.to);

// --------------------------------------------------
// UserList Component
// --------------------------------------------------

const UserList = () => {
  const currUserId = localStorage.getItem("crUserId");
  const currEmail = localStorage.getItem("email");

  // Data
  const [users, setUsers] = useState([]);
  const [pendingRequests, setPendingRequests] = useState([]);

  // Optimistic sent requests
  const [sentRequests, setSentRequests] = useState([]);

  // Search and filters
  const [search, setSearch] = useState("");
  const [collegeFilter, setCollegeFilter] = useState("");
  const [skillFilter, setSkillFilter] = useState("");
  const [availabilityFilter, setAvailabilityFilter] = useState("");

  // Tabs
  const [view, setView] = useState("connect");
  const [activeTab, setActiveTab] = useState("all");

  // Loading and errors
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState("");

  // Prevent duplicate requests
  const [processingUsers, setProcessingUsers] = useState([]);

  // --------------------------------------------------
  // Fetch users and connection requests
  // --------------------------------------------------

  const fetchData = async () => {
    try {
      setLoading(true);
      setError("");

      const [userResponse, requestResponse] = await Promise.all([
        getAllUsers(),
        currUserId
          ? getPendingRequests(currUserId)
          : Promise.resolve([]),
      ]);

      const userList = userResponse?.data?.userList || [];

      // Exclude only the currently logged-in user.
      // DO NOT exclude already connected developers.
      const otherUsers = userList.filter(
        (user) =>
          user.email !== currEmail &&
          getId(user._id) !== getId(currUserId)
      );

      const requests = Array.isArray(requestResponse)
        ? requestResponse
        : requestResponse?.pendingRequests ||
          requestResponse?.requests ||
          [];

      setUsers(otherUsers);
      setPendingRequests(requests);

      // Remove optimistic entries now confirmed by the server.
      setSentRequests((previous) =>
        previous.filter(
          (userId) =>
            !requests.some(
              (request) =>
                getRequestFrom(request) === getId(currUserId) &&
                getRequestTo(request) === userId
            )
        )
      );

    } catch (err) {
      console.error("Error fetching developers:", err);
      setError("Unable to load developers. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // --------------------------------------------------
  // Connection status
  // --------------------------------------------------

  const isUserConnected = (user) => {
    const connections = toArray(user.connections).map(getId);

    return connections.includes(getId(currUserId));
  };

  const isUserRequested = (user) => {
    const userId = getId(user._id);

    return (
      sentRequests.includes(userId) ||
      pendingRequests.some(
        (request) =>
          getRequestFrom(request) === getId(currUserId) &&
          getRequestTo(request) === userId
      )
    );
  };

  const isUserPending = (user) => {
    return pendingRequests.some(
      (request) =>
        getRequestFrom(request) === getId(user._id) &&
        getRequestTo(request) === getId(currUserId)
    );
  };

  // --------------------------------------------------
  // Send connection request
  // --------------------------------------------------

  const handleConnect = async (userId) => {
    if (!currUserId) {
      alert("Please log in to connect with developers.");
      return;
    }

    if (
      isUserConnected({ _id: userId }) ||
      isUserRequested({ _id: userId }) ||
      isUserPending({ _id: userId }) ||
      processingUsers.includes(userId)
    ) {
      return;
    }

    try {
      setSentRequests((previous) => [
        ...new Set([...previous, userId]),
      ]);

      setProcessingUsers((previous) => [...previous, userId]);

      await sendConnectionRequest({
        fromId: currUserId,
        toId: userId,
      });

      await fetchData();

    } catch (err) {
      console.error("Error sending connection request:", err);

      setSentRequests((previous) =>
        previous.filter((id) => id !== userId)
      );

      alert(
        err?.response?.data?.message ||
        "Unable to send connection request."
      );

    } finally {
      setProcessingUsers((previous) =>
        previous.filter((id) => id !== userId)
      );
    }
  };

  // --------------------------------------------------
  // Accept incoming request
  // --------------------------------------------------

  const handleAccept = async (request) => {
    try {
      const requesterId = getRequestFrom(request);

      if (!requesterId || !currUserId) {
        alert("Invalid connection request.");
        return;
      }

      setActionLoading(true);

      await acceptConnectionRequest({
        userId: currUserId,
        requesterId,
      });

      await fetchData();

    } catch (err) {
      console.error("Error accepting request:", err);

      alert(
        err?.response?.data?.message ||
        "Unable to accept connection request."
      );

    } finally {
      setActionLoading(false);
    }
  };

  // --------------------------------------------------
  // Reject incoming request
  // --------------------------------------------------

  const handleReject = async (request) => {
    try {
      const requesterId = getRequestFrom(request);

      if (!requesterId || !currUserId) {
        alert("Invalid connection request.");
        return;
      }

      setActionLoading(true);

      await removeConnectionRequest({
        fromId: requesterId,
        toId: currUserId,
      });

      await fetchData();

    } catch (err) {
      console.error("Error rejecting request:", err);

      alert(
        err?.response?.data?.message ||
        "Unable to reject connection request."
      );

    } finally {
      setActionLoading(false);
    }
  };

  // --------------------------------------------------
  // Remove connection
  // --------------------------------------------------

  const handleRemove = async (userId) => {
    try {
      if (!currUserId || !userId) return;

      setActionLoading(true);

      await removeConnectionRequest({
        fromId: currUserId,
        toId: userId,
      });

      await fetchData();

    } catch (err) {
      console.error("Error removing connection:", err);

      alert(
        err?.response?.data?.message ||
        "Unable to remove connection."
      );

    } finally {
      setActionLoading(false);
    }
  };

  // --------------------------------------------------
  // Incoming requests
  // --------------------------------------------------

  const incomingRequests = useMemo(() => {
    return pendingRequests.filter(
      (request) =>
        getRequestTo(request) === getId(currUserId)
    );
  }, [pendingRequests, currUserId]);

  // --------------------------------------------------
  // Connected developers
  // --------------------------------------------------

  const connectedUsers = useMemo(() => {
    return users.filter((user) => isUserConnected(user));
  }, [users, currUserId]);

  // --------------------------------------------------
  // Search and filtering
  // --------------------------------------------------

  const filteredUsers = useMemo(() => {
    let result = [...users];

    // Search
    if (search.trim()) {
      const keyword = search.toLowerCase().trim();

      result = result.filter((user) => {
        const searchableFields = [
          user.name,
          user.username,
          user.email,
          user.degree,
          user.primaryRole,
          user.bio,
          user.college,
          ...toArray(user.interest),
          ...toArray(user.collaborationInterests),
          ...getUserSkills(user),
        ];

        return searchableFields.some((field) =>
          String(field || "").toLowerCase().includes(keyword)
        );
      });
    }

    // Skills
    if (skillFilter.trim()) {
      const keyword = skillFilter.toLowerCase().trim();

      result = result.filter((user) => {
        const skills = [
          ...getUserSkills(user),
          user.primaryRole,
          ...toArray(user.interest),
        ];

        return skills.some((skill) =>
          String(skill || "").toLowerCase().includes(keyword)
        );
      });
    }

    // College
    if (collegeFilter.trim()) {
      result = result.filter((user) =>
        String(user.college || "")
          .toLowerCase()
          .includes(collegeFilter.toLowerCase().trim())
      );
    }

    // Availability
    if (availabilityFilter) {
      result = result.filter((user) =>
        String(user.availability || "")
          .toLowerCase()
          .includes(availabilityFilter.toLowerCase())
      );
    }

    // IMPORTANT:
    // Do not filter out connected developers here.
    // All developers remain visible in Find Developers.

    return result;

  }, [
    users,
    search,
    skillFilter,
    collegeFilter,
    availabilityFilter,
  ]);

  // --------------------------------------------------
  // Filter tabs
  // --------------------------------------------------

  const handleFilterTab = (tab) => {
    setActiveTab(tab);

    if (tab === "skills") {
      setCollegeFilter("");
    } else if (tab === "college") {
      setSkillFilter("");
    } else {
      setSkillFilter("");
      setCollegeFilter("");
    }
  };

  // --------------------------------------------------
  // Navigation tabs
  // --------------------------------------------------

  const mainTabs = [
    { id: "connect", label: "Find Developers" },
    {
      id: "requests",
      label: "Requests",
      count: incomingRequests.length,
    },
    {
      id: "connections",
      label: "Connections",
      count: connectedUsers.length,
    },
  ];

  const filterTabs = [
    { id: "all", label: "All Developers" },
    { id: "skills", label: "By Skills" },
    { id: "college", label: "By College" },
  ];

  const selectStyle = {
    "& .MuiOutlinedInput-root": {
      borderRadius: "14px",
      backgroundColor: "#fff",
    },
  };

  // --------------------------------------------------
  // JSX
  // --------------------------------------------------

  return (
    <Box className="min-h-screen bg-[#F8F6F1] px-4 py-10 md:px-8">

      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mb-8 text-center">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.25em] text-orange-700">
            DevConnect Community
          </p>

          <Typography
            variant="h3"
            sx={{
              fontWeight: 800,
              color: "#171717",
            }}
          >
            Find Your Developer Community
          </Typography>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-slate-600 md:text-base">
            Discover developers, connect with like-minded people,
            and find teammates for your next big idea.
          </p>
        </div>

        {/* Main tabs */}
        <div className="mb-8 flex flex-wrap justify-center gap-3">
          {mainTabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setView(tab.id)}
              className={`rounded-full px-6 py-3 text-sm font-semibold transition-all duration-200 ${
                view === tab.id
                  ? "bg-[#1B2436] text-white shadow-lg"
                  : "border border-slate-200 bg-white text-slate-600 hover:border-orange-300 hover:text-orange-700"
              }`}
            >
              {tab.label}

              {tab.count > 0 && (
                <span
                  className={`ml-2 rounded-full px-2 py-0.5 text-xs ${
                    view === tab.id
                      ? "bg-white/20 text-white"
                      : "bg-orange-100 text-orange-800"
                  }`}
                >
                  {tab.count}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Find Developers */}
        {view === "connect" && (
          <>

            {/* Filter tabs */}
            <div className="mb-6 flex flex-wrap justify-center gap-2">
              {filterTabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleFilterTab(tab.id)}
                  className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                    activeTab === tab.id
                      ? "bg-orange-700 text-white shadow-md"
                      : "bg-white text-slate-600 hover:bg-orange-50"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Search and filters */}
            <Box className="mb-8 rounded-3xl border border-slate-200 bg-white p-4 shadow-sm md:p-6">

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">

                <TextField
                  fullWidth
                  placeholder="Search developers..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  sx={selectStyle}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <SearchIcon className="text-slate-400" />
                      </InputAdornment>
                    ),
                  }}
                />

                {(activeTab === "skills" || activeTab === "all") && (
                  <TextField
                    fullWidth
                    placeholder="Filter by skill or role"
                    value={skillFilter}
                    onChange={(e) => setSkillFilter(e.target.value)}
                    sx={selectStyle}
                  />
                )}

                {(activeTab === "college" || activeTab === "all") && (
                  <TextField
                    fullWidth
                    placeholder="Filter by college"
                    value={collegeFilter}
                    onChange={(e) => setCollegeFilter(e.target.value)}
                    sx={selectStyle}
                  />
                )}

                <TextField
                  fullWidth
                  select
                  label="Availability"
                  value={availabilityFilter}
                  onChange={(e) =>
                    setAvailabilityFilter(e.target.value)
                  }
                  sx={selectStyle}
                >
                  <MenuItem value="">All Availability</MenuItem>
                  <MenuItem value="available">Available</MenuItem>
                  <MenuItem value="weekends">Weekends</MenuItem>
                  <MenuItem value="part-time">Part Time</MenuItem>
                  <MenuItem value="full-time">Full Time</MenuItem>
                </TextField>

              </div>

              {(search ||
                skillFilter ||
                collegeFilter ||
                availabilityFilter) && (
                <div className="mt-4 flex justify-end">
                  <button
                    type="button"
                    onClick={() => {
                      setSearch("");
                      setSkillFilter("");
                      setCollegeFilter("");
                      setAvailabilityFilter("");
                    }}
                    className="text-sm font-semibold text-orange-700 hover:text-orange-900"
                  >
                    Clear all filters
                  </button>
                </div>
              )}

            </Box>

            {/* Developer count */}
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <Typography
                  variant="h5"
                  sx={{
                    fontWeight: 800,
                    color: "#171717",
                  }}
                >
                  Discover Developers
                </Typography>

                <p className="mt-1 text-sm text-slate-500">
                  Developers who match your interests and skills.
                </p>
              </div>

              <span className="rounded-full bg-orange-100 px-4 py-2 text-sm font-semibold text-orange-800">
                {filteredUsers.length} Developers
              </span>
            </div>

            {/* Loading */}
            {loading && (
              <div className="py-16 text-center text-slate-500">
                Loading developers...
              </div>
            )}

            {/* Error */}
            {!loading && error && (
              <div className="rounded-2xl bg-red-50 p-6 text-center text-red-700">
                {error}

                <button
                  type="button"
                  onClick={fetchData}
                  className="ml-2 font-bold underline"
                >
                  Retry
                </button>
              </div>
            )}

            {/* Developer cards */}
            {!loading && !error && filteredUsers.length > 0 && (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

                {filteredUsers.map((user) => (
                  <UserCard
                    key={getId(user._id)}
                    user={user}
                    isConnected={isUserConnected(user)}
                    isRequested={isUserRequested(user)}
                    isPending={isUserPending(user)}
                    onConnect={() => handleConnect(getId(user._id))}
                    onRemove={() => handleRemove(getId(user._id))}
                  />
                ))}

              </div>
            )}

            {/* Empty state */}
            {!loading && !error && filteredUsers.length === 0 && (
              <div className="rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
                <h3 className="text-xl font-bold text-slate-800">
                  No developers found
                </h3>

                <p className="mt-2 text-sm text-slate-500">
                  Try changing your search or filters.
                </p>
              </div>
            )}

          </>
        )}

        {/* Requests */}
        {view === "requests" && (
          <>

            <div className="mb-6">
              <Typography
                variant="h5"
                sx={{
                  fontWeight: 800,
                  color: "#171717",
                }}
              >
                Connection Requests
              </Typography>

              <p className="mt-1 text-sm text-slate-500">
                Developers who want to connect with you.
              </p>
            </div>

            {loading ? (
              <div className="py-16 text-center text-slate-500">
                Loading requests...
              </div>
            ) : incomingRequests.length > 0 ? (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

                {incomingRequests.map((request) => {
                  const requesterId = getRequestFrom(request);

                  const user = users.find(
                    (item) => getId(item._id) === requesterId
                  );

                  if (!user) return null;

                  return (
                    <UserCard
                      key={getId(request._id) || requesterId}
                      user={user}
                      isPending={true}
                      showAcceptButton={true}
                      onAccept={() => handleAccept(request)}
                      onRemove={() => handleReject(request)}
                    />
                  );
                })}

              </div>
            ) : (
              <div className="rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
                <h3 className="text-xl font-bold text-slate-800">
                  No pending requests
                </h3>

                <p className="mt-2 text-sm text-slate-500">
                  When developers send you connection requests,
                  they will appear here.
                </p>
              </div>
            )}

          </>
        )}

        {/* Connections */}
        {view === "connections" && (
          <>

            <div className="mb-6">
              <Typography
                variant="h5"
                sx={{
                  fontWeight: 800,
                  color: "#171717",
                }}
              >
                Your Connections
              </Typography>

              <p className="mt-1 text-sm text-slate-500">
                Developers you are already connected with.
              </p>
            </div>

            {loading ? (
              <div className="py-16 text-center text-slate-500">
                Loading connections...
              </div>
            ) : connectedUsers.length > 0 ? (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

                {connectedUsers.map((user) => (
                  <UserCard
                    key={getId(user._id)}
                    user={user}
                    isConnected={true}
                    onRemove={() => handleRemove(getId(user._id))}
                  />
                ))}

              </div>
            ) : (
              <div className="rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
                <h3 className="text-xl font-bold text-slate-800">
                  No connections yet
                </h3>

                <p className="mt-2 text-sm text-slate-500">
                  Explore developers and send your first connection request.
                </p>

                <button
                  type="button"
                  onClick={() => setView("connect")}
                  className="mt-5 rounded-full bg-orange-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-orange-800"
                >
                  Find Developers
                </button>
              </div>
            )}

          </>
        )}

      </div>

      {/* Action feedback */}
      {actionLoading && (
        <div className="fixed bottom-5 right-5 z-50 rounded-full bg-[#1B2436] px-5 py-3 text-sm font-semibold text-white shadow-xl">
          Updating connections...
        </div>
      )}

    </Box>
  );
};

export default UserList;
