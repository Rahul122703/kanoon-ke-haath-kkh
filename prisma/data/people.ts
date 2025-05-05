export type UserType = {
  name: string;
  background: "PROFESSIONAL" | "STUDENT" | "OTHERS";
  organization?: string;
  email: string;
  password: string;
  state: string;
  role: "USER" | "ADMIN";
};
export const users: UserType[] = [
  {
    name: "ADMIN",
    background: "PROFESSIONAL",
    organization: "Brekke LLC",
    email: "Carter_Romaguera@yahoo.com",
    password: "12345678",
    state: "Heaney and Sons",
    role: "ADMIN",
  },
  {
    name: "Ashlynn",
    background: "PROFESSIONAL",
    organization: "Abshire, O'Reilly and Mohr",
    email: "Keanu_Conn37@yahoo.com",
    password: "12345678",
    state: "Hickle - Farrell",
    role: "USER",
  },
  {
    name: "TEST",
    background: "STUDENT",
    organization: "Tester",
    email: "test@gmail.com",
    password: "12345678",
    state: "Test State",
    role: "USER",
  },
  {
    name: "Rahul",
    background: "PROFESSIONAL",
    organization: "rahul",
    email: "killbusyness@gmail.com",
    password: "12345678",
    state: "Test State",
    role: "ADMIN",
  },
];
