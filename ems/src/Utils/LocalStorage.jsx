
const employees = [
  {
    firstName: "Rahul",
    name: "Rahul Sharma",
    email: "rahul.sharma@example.com",
    contact: "9876543210",
    password: "123",

    taskNumbers: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 1
    },

    tasks: [
      {
        taskTitle: "Update Website",
        description: "Update homepage UI",
        category: "Development",
        taskDate: "2026-03-16",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        taskTitle: "Fix Login Bug",
        description: "Resolve login authentication issue",
        category: "Bug Fix",
        taskDate: "2026-03-17",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        taskTitle: "Write Documentation",
        description: "Prepare API documentation",
        category: "Documentation",
        taskDate: "2026-03-18",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      }
    ]
  },
 

  {
    firstName: "Amit",
    name: "Amit Verma",
    email: "amit.verma@example.com",
    contact: "9876543211",
    password: "123",

    taskNumbers: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 0
    },

    tasks: [
      {
        taskTitle: "Design Login Page",
        description: "Create login UI",
        category: "Design",
        taskDate: "2026-03-17",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        taskTitle: "Image Optimization",
        description: "Reduce image size",
        category: "Optimization",
        taskDate: "2026-03-18",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      }
    ]
  },

  {
    firstName: "Neha",
    name: "Neha Singh",
    email: "neha.singh@example.com",
    contact: "9876543212",
    password: "123",

    taskNumbers: {
      active: 1,
      newTask: 1,
      completed: 0,
      failed: 1
    },

    tasks: [
      {
        taskTitle: "API Integration",
        description: "Integrate backend APIs",
        category: "Development",
        taskDate: "2026-03-19",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        taskTitle: "Fix CSS Issues",
        description: "Resolve responsive issues",
        category: "Bug Fix",
        taskDate: "2026-03-18",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      }
    ]
  },

  {
    firstName: "Priya",
    name: "Priya Gupta",
    email: "priya.gupta@example.com",
    contact: "9876543213",
    password: "123",

    taskNumbers: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 0
    },

    tasks: [
      {
        taskTitle: "Create Dashboard",
        description: "Design admin dashboard",
        category: "Design",
        taskDate: "2026-03-20",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        taskTitle: "Client Meeting",
        description: "Discuss project requirements",
        category: "Communication",
        taskDate: "2026-03-18",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      }
    ]
  },

  {
    firstName: "Arjun",
    name: "Arjun Patel",
    email: "arjun.patel@example.com",
    contact: "9876543214",
    password: "123",

    taskNumbers: {
      active: 1,
      newTask: 1,
      completed: 0,
      failed: 0
    },

    tasks: [
      {
        taskTitle: "Setup Database",
        description: "Configure MongoDB",
        category: "Backend",
        taskDate: "2026-03-21",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      }
    ]
  }
];
 const admin= [{
    "name": "Admin User",
    "email": "admin@example.com",
    "contact": "9999999999",
    "password": "123"
  }
 ];
 export const  setLocalStorage =()=>{
    localStorage.setItem('employees', JSON.stringify(employees))
    localStorage.setItem('admin', JSON.stringify(admin))

 }
 export const  getLocalStorage =()=>{
    const employees=JSON.parse(localStorage.getItem('employees'));
     const admin=JSON.parse(localStorage.getItem('admin'));
   return{employees,admin}
 }