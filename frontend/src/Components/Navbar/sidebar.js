
import React from 'react';
import {
  FaUser,
  FaUsers,
  FaUserFriends,
  FaRegCommentDots,
  FaFolderOpen,
  FaBookOpen,
  FaCalendarAlt,
  FaComments
} from 'react-icons/fa';

const Sidebar = ({ setActiveComponent }) => {
  const menuItems = [
    { name: 'Profile', component: 'Profile', icon: FaUser },
    { name: 'Connections', component: 'Connections', icon: FaUserFriends },
    { name: 'Chat Room', component: 'ChatRoom', icon: FaRegCommentDots },
    { name: 'Team Groups', component: 'TeamGroups', icon: FaUsers },
    { name: 'Resources', component: 'ResourceSharing', icon: FaFolderOpen },
    { name: 'Events', component: 'Events', icon: FaCalendarAlt },
    { name: 'Discussion Rooms', component: 'DiscussionRooms', icon: FaComments },
    { name: 'Insights & Blog', component: 'Insights', icon: FaBookOpen },
  ];

  return (
    <aside className="
      group
      bg-[#0B1220]/90
      backdrop-blur-xl
      border-r border-white/20
      text-white
      w-16 hover:w-64
      p-3 hover:p-5
      min-h-screen
      flex flex-col
      space-y-4
      shadow-[4px_0_30px_rgba(0,0,0,0.12)]
      transition-all duration-300 ease-in-out
      overflow-hidden
      flex-shrink-0
    ">

      {menuItems.map((item) => {
        const Icon = item.icon;

        return (
          <button
            key={item.name}
            onClick={() => setActiveComponent(item.component)}
            title={item.name}
            className="
              flex items-center gap-4
              p-3 rounded-xl
              border border-transparent
              hover:bg-white/15
              hover:border-white/20
              hover:shadow-lg
              hover:text-orange-200
              whitespace-nowrap
              transition-all duration-200
              w-full
            "
          >
            <Icon className="text-xl min-w-5" />

            <span className="
              opacity-0
              group-hover:opacity-100
              transition-opacity duration-200
            ">
              {item.name}
            </span>
          </button>
        );
      })}

    </aside>
  );
};

export default Sidebar;
