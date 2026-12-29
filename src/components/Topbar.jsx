
import { Menu, Search, Bell, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";

function Topbar({ openSidebar }) {
  const { currentUser, logout } = useApp();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const initials = currentUser?.name
    ? currentUser.name
        .split(" ")
        .map((word) => word[0])
        .join("")
        .slice(0, 2)
        .toUpperCase()
    : "SP";

  return (
    <header className="topbar">
      <div className="topbar-left">
        <button
          className="menu-button"
          onClick={openSidebar}
          aria-label="Open navigation"
        >
          <Menu size={23} />
        </button>

        <div className="topbar-search">
          <Search size={18} />

          <input
            type="text"
            placeholder="Search anything..."
            aria-label="Search"
          />

          <span>Ctrl K</span>
        </div>
      </div>

      <div className="topbar-right">
        <button
          className="notification-button"
          aria-label="Notifications"
        >
          <Bell size={20} />
          <span className="notification-dot"></span>
        </button>

        <div className="topbar-profile">
          <div className="profile-avatar">{initials}</div>

          <div className="profile-info">
            <strong>{currentUser?.name || "User"}</strong>
            <span>{currentUser?.role || "Member"}</span>
          </div>

          <button
            className="btn btn-sm btn-outline-danger ms-3"
            onClick={handleLogout}
            title="Logout"
          >
            <LogOut size={16} />
            <span className="ms-1">Logout</span>
          </button>
        </div>
      </div>
    </header>
  );
}

export default Topbar;
