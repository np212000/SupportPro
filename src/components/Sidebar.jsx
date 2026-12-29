
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Ticket,
  MessageCircle,
  BookOpen,
  Users,
  UserCog,
  ChartNoAxesCombined,
  MessageSquareText,
  FileBarChart,
  Headset,
  X,
} from "lucide-react";
import { useApp } from "../context/AppContext";

const navigation = [
  {
    name: "Dashboard",
    path: "/",
    icon: LayoutDashboard,
    roles: ["Admin", "Agent", "Customer"],
  },
  {
    name: "Tickets",
    path: "/tickets",
    icon: Ticket,
    roles: ["Admin", "Agent", "Customer"],
  },
  {
    name: "Live Chat",
    path: "/chat",
    icon: MessageCircle,
    roles: ["Admin", "Agent"],
  },
  {
    name: "Knowledge Base",
    path: "/knowledge",
    icon: BookOpen,
    roles: ["Admin", "Agent", "Customer"],
  },
  {
    name: "Customers",
    path: "/customers",
    icon: Users,
    roles: ["Admin"],
  },
  {
    name: "Agents",
    path: "/agents",
    icon: UserCog,
    roles: ["Admin"],
  },
  {
    name: "Analytics",
    path: "/analytics",
    icon: ChartNoAxesCombined,
    roles: ["Admin", "Agent"],
  },
  {
    name: "Feedback",
    path: "/feedback",
    icon: MessageSquareText,
    roles: ["Admin", "Customer"],
  },
  {
    name: "Reports",
    path: "/reports",
    icon: FileBarChart,
    roles: ["Admin"],
  },
];

function Sidebar({ isOpen, closeSidebar }) {
  const { currentUser } = useApp();

  const filteredNavigation = navigation.filter((item) =>
    item.roles.includes(currentUser?.role)
  );

  return (
    <>
      {isOpen && (
        <div className="sidebar-overlay" onClick={closeSidebar}></div>
      )}

      <aside className={`sidebar ${isOpen ? "sidebar-open" : ""}`}>
        <div className="sidebar-brand">
          <div className="brand-icon">
            <Headset size={23} />
          </div>

          <div>
            <h5>SupportPro</h5>
            <span>Helpdesk System</span>
          </div>

          <button
            className="sidebar-close d-lg-none"
            onClick={closeSidebar}
            aria-label="Close sidebar"
          >
            <X size={21} />
          </button>
        </div>

        <div className="sidebar-section-title">
          WORKSPACE
        </div>

        <nav className="sidebar-nav">
          {filteredNavigation.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                onClick={closeSidebar}
                className={({ isActive }) =>
                  `sidebar-link ${isActive ? "active" : ""}`
                }
              >
                <Icon size={19} strokeWidth={1.8} />
                <span>{item.name}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          <div className="support-avatar">SP</div>

          <div>
            <strong>Support Team</strong>
            <span>{currentUser?.role || "Helpdesk"} Panel</span>
          </div>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
