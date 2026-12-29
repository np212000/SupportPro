
export const initialChats = [
  {
    id: 1,
    customer: "Rahul Sharma",
    email: "rahul@example.com",
    online: true,
    unread: 2,
    messages: [
      {
        id: 101,
        sender: "customer",
        text: "Hello, I am having trouble with my laptop.",
        time: "10:15 AM",
      },
      {
        id: 102,
        sender: "agent",
        text: "Hello Rahul! How can I help you today?",
        time: "10:16 AM",
      },
      {
        id: 103,
        sender: "customer",
        text: "My laptop is not starting.",
        time: "10:17 AM",
      },
    ],
  },
  {
    id: 2,
    customer: "Priya Mehta",
    email: "priya@example.com",
    online: true,
    unread: 1,
    messages: [
      {
        id: 201,
        sender: "customer",
        text: "I cannot install the software.",
        time: "11:05 AM",
      },
      {
        id: 202,
        sender: "agent",
        text: "Could you please share the error message?",
        time: "11:06 AM",
      },
    ],
  },
  {
    id: 3,
    customer: "Karan Joshi",
    email: "karan@example.com",
    online: false,
    unread: 0,
    messages: [
      {
        id: 301,
        sender: "customer",
        text: "My internet connection keeps disconnecting.",
        time: "Yesterday",
      },
    ],
  },
];
