
import { createContext, useContext, useEffect, useState } from "react";
import { initialTickets, initialAgents } from "../data/mockData";
import { initialCustomers } from "../data/customerData";
import { getStoredData, saveStoredData } from "../utils/storage";
import { initialChats } from "../data/chatData";

const AppContext = createContext();

const initialUsers = [
  {
    id: 1,
    name: "Admin User",
    email: "admin@supportpro.com",
    password: "Admin123",
    role: "Admin",
  },
  {
    id: 2,
    name: "Amit Patel",
    email: "agent@supportpro.com",
    password: "Agent123",
    role: "Agent",
  },
  {
    id: 3,
    name: "Rahul Sharma",
    email: "customer@supportpro.com",
    password: "Customer123",
    role: "Customer",
  },
];

export function AppProvider({ children }) {
  // Authentication
  const [users, setUsers] = useState(() =>
    getStoredData("supportpro_users", initialUsers)
  );

  const [currentUser, setCurrentUser] = useState(() =>
    getStoredData("supportpro_current_user", null)
  );

  // Existing application data
  const [tickets, setTickets] = useState(() =>
    getStoredData("supportpro_tickets", initialTickets)
  );

  const [agents, setAgents] = useState(() =>
    getStoredData("supportpro_agents", initialAgents)
  );

  const [customers, setCustomers] = useState(() =>
    getStoredData("supportpro_customers", initialCustomers)
  );

  const [chats, setChats] = useState(() =>
    getStoredData("supportpro_chats", initialChats)
  );

  // Save data to localStorage
  useEffect(() => {
    saveStoredData("supportpro_users", users);
  }, [users]);

  useEffect(() => {
    saveStoredData("supportpro_current_user", currentUser);
  }, [currentUser]);

  useEffect(() => {
    saveStoredData("supportpro_tickets", tickets);
  }, [tickets]);

  useEffect(() => {
    saveStoredData("supportpro_agents", agents);
  }, [agents]);

  useEffect(() => {
    saveStoredData("supportpro_customers", customers);
  }, [customers]);

  useEffect(() => {
    saveStoredData("supportpro_chats", chats);
  }, [chats]);

  // Login
  const login = (email, password, role) => {
    const user = users.find(
      (item) =>
        item.email.toLowerCase() === email.trim().toLowerCase() &&
        item.password === password &&
        item.role === role
    );

    if (!user) {
      return {
        success: false,
        message: "Invalid email, password or selected role.",
      };
    }

    const loggedInUser = {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    };

    setCurrentUser(loggedInUser);

    return { success: true, user: loggedInUser };
  };

  // Registration
  const register = (name, email, password, role) => {
    const normalizedEmail = email.trim().toLowerCase();

    const existingUser = users.some(
      (user) => user.email.toLowerCase() === normalizedEmail
    );

    if (existingUser) {
      return {
        success: false,
        message: "An account with this email already exists.",
      };
    }

    const newUser = {
      id: Date.now(),
      name: name.trim(),
      email: normalizedEmail,
      password,
      role,
    };

    setUsers((current) => [...current, newUser]);

    setCurrentUser({
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
      role: newUser.role,
    });

    return { success: true };
  };

  // Logout
  const logout = () => {
    setCurrentUser(null);
  };

  // Tickets
  const addTicket = (ticket) => {
    const newTicket = {
      ...ticket,
      id: Date.now(),
      createdAt: new Date().toISOString().slice(0, 10),
    };

    setTickets((current) => [newTicket, ...current]);

    const existingCustomer = customers.some(
      (customer) =>
        customer.email.toLowerCase() === ticket.email.toLowerCase()
    );

    if (!existingCustomer) {
      const newCustomer = {
        id: Date.now() + 1,
        name: ticket.customer,
        email: ticket.email,
        phone: "",
        company: "",
        status: "Active",
        joinedAt: new Date().toISOString().slice(0, 10),
      };

      setCustomers((current) => [newCustomer, ...current]);
    }
  };

  const updateTicket = (id, updatedData) => {
    setTickets((current) =>
      current.map((ticket) =>
        ticket.id === id ? { ...ticket, ...updatedData } : ticket
      )
    );

    if (updatedData.customer && updatedData.email) {
      setCustomers((current) => {
        const exists = current.some(
          (customer) =>
            customer.email.toLowerCase() === updatedData.email.toLowerCase()
        );

        if (exists) {
          return current.map((customer) =>
            customer.email.toLowerCase() === updatedData.email.toLowerCase()
              ? { ...customer, name: updatedData.customer }
              : customer
          );
        }

        return [
          {
            id: Date.now() + 1,
            name: updatedData.customer,
            email: updatedData.email,
            phone: "",
            company: "",
            status: "Active",
            joinedAt: new Date().toISOString().slice(0, 10),
          },
          ...current,
        ];
      });
    }
  };

  const deleteTicket = (id) => {
    setTickets((current) =>
      current.filter((ticket) => ticket.id !== id)
    );
  };

  // Customers
  const addCustomer = (customer) => {
    setCustomers((current) => [
      {
        ...customer,
        id: Date.now(),
        joinedAt: new Date().toISOString().slice(0, 10),
      },
      ...current,
    ]);
  };

  const updateCustomer = (id, updatedData) => {
    setCustomers((current) =>
      current.map((customer) =>
        customer.id === id ? { ...customer, ...updatedData } : customer
      )
    );
  };

  const deleteCustomer = (id) => {
    setCustomers((current) =>
      current.map((customer) =>
        customer.id === id
          ? { ...customer, status: "Inactive" }
          : customer
      )
    );
  };

  // Agents
  const addAgent = (agent) => {
    setAgents((current) => [
      ...current,
      {
        ...agent,
        id: Date.now(),
      },
    ]);
  };

  const updateAgent = (id, updatedData) => {
    setAgents((current) =>
      current.map((agent) =>
        agent.id === id ? { ...agent, ...updatedData } : agent
      )
    );
  };

  // Live Chat
  const sendMessage = (chatId, text) => {
    const newMessage = {
      id: Date.now(),
      sender: "agent",
      text,
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setChats((current) =>
      current.map((chat) =>
        chat.id === chatId
          ? {
              ...chat,
              messages: [...chat.messages, newMessage],
              lastMessage: text,
            }
          : chat
      )
    );
  };

  const clearUnread = (chatId) => {
    setChats((current) =>
      current.map((chat) =>
        chat.id === chatId ? { ...chat, unread: 0 } : chat
      )
    );
  };

  return (
    <AppContext.Provider
      value={{
        users,
        currentUser,
        login,
        register,
        logout,
        tickets,
        agents,
        customers,
        chats,
        addTicket,
        updateTicket,
        deleteTicket,
        addCustomer,
        updateCustomer,
        deleteCustomer,
        addAgent,
        updateAgent,
        sendMessage,
        clearUnread,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);

  if (!context) {
    throw new Error("useApp must be used inside AppProvider");
  }

  return context;
}
