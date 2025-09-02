import { Todo } from "@/components/dashboard/TodoList";

export const mockTodos: Todo[] = [
  {
    id: "1",
    title: "Submit project report",
    description: "Finalize and submit the quarterly project report to the manager by 3:00 PM",
    dueDate: new Date(2023, 7, 16, 18, 0), // Aug 16, 2023, 18:00
    status: "completed"
  },
  {
    id: "2", 
    title: "Team stand-up meeting",
    description: "Attend the daily stand-up meeting with the product team on Zoom",
    dueDate: new Date(2023, 7, 16, 18, 0), // Aug 16, 2023, 18:00
    status: "upcoming"
  },
  {
    id: "3",
    title: "Client follow-up email", 
    description: "Draft and send the follow-up email to the client regarding the new contract terms",
    dueDate: new Date(2023, 7, 16, 18, 0), // Aug 16, 2023, 18:00
    status: "upcoming"
  },
  {
    id: "4",
    title: "Review pull requests",
    description: "Check and review the pending pull requests on GitHub before EOD",
    dueDate: new Date(2023, 7, 16, 18, 0), // Aug 16, 2023, 18:00
    status: "completed"
  },
  {
    id: "5",
    title: "Buy groceries",
    description: "Pick up essentials like vegetables, milk, and bread from the nearby supermarket",
    dueDate: new Date(2023, 7, 16, 18, 0), // Aug 16, 2023, 18:00
    status: "upcoming"
  },
  {
    id: "6",
    title: "Workout session", 
    description: "Attend the 1-hour virtual HIIT workout class scheduled",
    dueDate: new Date(2023, 7, 16, 18, 0), // Aug 16, 2023, 18:00
    status: "completed"
  }
];

// Generate more realistic dates for better calendar visualization
const now = new Date();
const getRandomDate = (daysOffset: number) => {
  const date = new Date(now);
  date.setDate(date.getDate() + daysOffset);
  date.setHours(Math.floor(Math.random() * 12) + 8); // Random time between 8-20
  date.setMinutes(Math.floor(Math.random() * 60));
  return date;
};

// Update todos with better distributed dates
mockTodos[0].dueDate = getRandomDate(-2); // 2 days ago - completed
mockTodos[1].dueDate = getRandomDate(1);  // Tomorrow - upcoming
mockTodos[2].dueDate = getRandomDate(3);  // 3 days from now - upcoming  
mockTodos[3].dueDate = getRandomDate(-1); // Yesterday - completed
mockTodos[4].dueDate = getRandomDate(5);  // 5 days from now - upcoming
mockTodos[5].dueDate = getRandomDate(0);  // Today - completed