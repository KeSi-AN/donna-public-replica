export type EventType = "class" | "meal" | "fitness" | "work" | "personal" | "focus";

export interface CalendarEvent {
  id: string;
  time: string; // "09:00"
  endTime?: string;
  title: string;
  type: EventType;
  location?: string;
  duration?: string;
  note?: string;
}

export type Priority = "high" | "medium" | "low";
export type TaskBucket = "today" | "upcoming" | "someday";

export interface Task {
  id: string;
  title: string;
  done: boolean;
  priority: Priority;
  due?: string;
  estimate?: string;
  bucket: TaskBucket;
  tag?: string;
}

export interface Email {
  id: string;
  sender: string;
  subject: string;
  preview: string;
  importance: "high" | "normal";
  time: string;
}

export type MemoryCategory =
  | "Personal"
  | "Preferences"
  | "People"
  | "Projects"
  | "Important dates"
  | "Routines";

export interface Memory {
  id: string;
  text: string;
  category: MemoryCategory;
  learned: string;
}

export const USER = {
  firstName: "Adham",
  initials: "AD",
};

export const eventTypeLabel: Record<EventType, string> = {
  class: "Class",
  meal: "Break",
  fitness: "Fitness",
  work: "Work",
  personal: "Personal",
  focus: "Focus",
};

export const todayEvents: CalendarEvent[] = [
  {
    id: "e1",
    time: "09:00",
    endTime: "09:45",
    title: "Morning review with Donna",
    type: "personal",
    duration: "45 min",
  },
  {
    id: "e2",
    time: "10:00",
    endTime: "12:00",
    title: "Data Analytics Class",
    type: "class",
    location: "Block C · Room 214",
    duration: "2 hrs",
    note: "Don't forget your charger.",
  },
  {
    id: "e3",
    time: "13:00",
    endTime: "14:00",
    title: "Lunch with Maya",
    type: "meal",
    location: "The Corner Deli",
    duration: "1 hr",
  },
  {
    id: "e4",
    time: "15:45",
    endTime: "17:15",
    title: "Free window",
    type: "focus",
    duration: "90 min",
  },
  {
    id: "e5",
    time: "17:30",
    endTime: "18:30",
    title: "Gym — leg day",
    type: "fitness",
    duration: "1 hr",
  },
  {
    id: "e6",
    time: "20:00",
    endTime: "21:30",
    title: "Finish internship report",
    type: "work",
    duration: "90 min",
  },
];

export const weekEvents: Record<string, CalendarEvent[]> = {
  Mon: [
    { id: "w1", time: "10:00", title: "Data Analytics Class", type: "class" },
    { id: "w2", time: "17:30", title: "Gym", type: "fitness" },
  ],
  Tue: [
    { id: "w3", time: "09:30", title: "Supplier call", type: "work" },
    { id: "w4", time: "14:00", title: "Study block", type: "focus" },
  ],
  Wed: [
    { id: "w5", time: "10:00", title: "Data Analytics Class", type: "class" },
    { id: "w6", time: "13:00", title: "Lunch with Maya", type: "meal" },
    { id: "w7", time: "17:30", title: "Gym", type: "fitness" },
  ],
  Thu: [
    { id: "w8", time: "11:00", title: "Internship stand-up", type: "work" },
    { id: "w9", time: "19:00", title: "Report writing", type: "focus" },
  ],
  Fri: [
    { id: "w10", time: "10:00", title: "Data Analytics Class", type: "class" },
    { id: "w11", time: "16:00", title: "Report deadline", type: "work" },
  ],
  Sat: [{ id: "w12", time: "11:00", title: "Boutique stock check", type: "personal" }],
  Sun: [{ id: "w13", time: "18:00", title: "Plan the week with Donna", type: "personal" }],
};

export const tasks: Task[] = [
  {
    id: "t1",
    title: "Finish internship report",
    done: false,
    priority: "high",
    due: "Today",
    estimate: "90 min",
    bucket: "today",
    tag: "Internship",
  },
  {
    id: "t2",
    title: "Call supplier about the new collection",
    done: false,
    priority: "high",
    due: "Today",
    estimate: "15 min",
    bucket: "today",
    tag: "Boutique",
  },
  {
    id: "t3",
    title: "Submit data analytics assignment",
    done: false,
    priority: "medium",
    due: "Tomorrow",
    estimate: "40 min",
    bucket: "today",
    tag: "Uni",
  },
  {
    id: "t4",
    title: "Buy gym shoes",
    done: false,
    priority: "low",
    estimate: "30 min",
    bucket: "today",
  },
  {
    id: "t5",
    title: "Book dentist appointment",
    done: false,
    priority: "medium",
    due: "Thu",
    estimate: "10 min",
    bucket: "upcoming",
  },
  {
    id: "t6",
    title: "Renew gym membership",
    done: false,
    priority: "low",
    due: "Next Mon",
    estimate: "10 min",
    bucket: "upcoming",
  },
  {
    id: "t7",
    title: "Prep slides for the boutique pitch",
    done: false,
    priority: "high",
    due: "Fri",
    estimate: "2 hrs",
    bucket: "upcoming",
    tag: "Boutique",
  },
  {
    id: "t8",
    title: "Learn a bit of Portuguese",
    done: false,
    priority: "low",
    bucket: "someday",
  },
  {
    id: "t9",
    title: "Redesign the boutique website",
    done: false,
    priority: "low",
    bucket: "someday",
    tag: "Boutique",
  },
];

export const emails: Email[] = [
  {
    id: "m1",
    sender: "Professor Rao",
    subject: "Assignment submission deadline changed",
    preview: "Moving the deadline to Friday 5pm — please resubmit the analytics notebook…",
    importance: "high",
    time: "08:12",
  },
  {
    id: "m2",
    sender: "Boutique Supplier",
    subject: "Re: New collection quotation",
    preview: "Attaching revised pricing for the spring order. Let me know before Thursday…",
    importance: "high",
    time: "07:40",
  },
  {
    id: "m3",
    sender: "Google",
    subject: "Security alert",
    preview: "A new sign-in on a Windows device. If this was you, no action needed.",
    importance: "normal",
    time: "Yesterday",
  },
];

export const memories: Memory[] = [
  {
    id: "n1",
    text: "Prefers studying at night, usually after 9pm.",
    category: "Preferences",
    learned: "Learned 3 weeks ago",
  },
  {
    id: "n2",
    text: "Internship report is due this weekend.",
    category: "Important dates",
    learned: "Learned Monday",
  },
  {
    id: "n3",
    text: "Usually goes to the gym in the evening, around 5:30.",
    category: "Routines",
    learned: "Noticed over 12 sessions",
  },
  {
    id: "n4",
    text: "Maya is his co-founder on the boutique project.",
    category: "People",
    learned: "You told me in June",
  },
  {
    id: "n5",
    text: "Runs a small clothing boutique on the side.",
    category: "Projects",
    learned: "Learned in May",
  },
  {
    id: "n6",
    text: "Doesn't like meetings before 9am.",
    category: "Preferences",
    learned: "Learned after 4 reschedules",
  },
  {
    id: "n7",
    text: "Mum's birthday is on the 14th of next month.",
    category: "Important dates",
    learned: "You asked me to remember",
  },
  {
    id: "n8",
    text: "Drinks coffee black, no sugar.",
    category: "Personal",
    learned: "Learned in April",
  },
];

export const notifications = [
  {
    id: "x1",
    title: "Deadline moved",
    body: "Professor Rao pushed the assignment to Friday. I updated your plan.",
    time: "12m ago",
  },
  {
    id: "x2",
    title: "Charger reminder",
    body: "Your laptop is at 34% and class runs two hours.",
    time: "40m ago",
  },
  {
    id: "x3",
    title: "Free window found",
    body: "90 minutes opened up between 3:45 and 5:15 today.",
    time: "1h ago",
  },
];
