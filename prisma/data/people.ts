export type UserType = { 
    name: string; 
    background:'PROFESSIONAL' | 'STUDENT' | 'OTHERS';
    organization?: string;
    email: string;
    password: string;
    state: string
  }
export const users:UserType [] = [
    {
        name: "Imogene",
        background: "PROFESSIONAL",
        organization: "Brekke LLC",
        email: "Carter_Romaguera@yahoo.com",
        password: "12345678",
        state: "Heaney and Sons"
    },
    {
        name: "Ashlynn",
        background: "PROFESSIONAL",
        organization: "Abshire, O'Reilly and Mohr",
        email: "Keanu_Conn37@yahoo.com",
        password: "12345678",
        state: "Hickle - Farrell"
    },
    {
        name: "Columbus",
        background: "OTHERS",
        organization: "Reichel - Lebsack",
        email: "Gwen.Herman@yahoo.com",
        password: "12345678",
        state: "Greenholt Group"
    },
    {
        name: "Juanita",
        background: "STUDENT",
        organization: "Christiansen, Sauer and Hilll",
        email: "Westley_Herzog78@hotmail.com",
        password: "12345678",
        state: "Blick, Huel and Boyer"
    },
    {
        name: "Ena",
        background: "STUDENT",
        organization: "Barrows - Mills",
        email: "Demond48@hotmail.com",
        password: "12345678",
        state: "Stark and Sons"
    },
    {
        name: "Stacy",
        background: "OTHERS",
        organization: "Mann - Smitham",
        email: "Shana_Bechtelar27@yahoo.com",
        password: "12345678",
        state: "Turcotte Group"
    },
    {
        name: "Milton",
        background: "OTHERS",
        organization: "Krajcik and Sons",
        email: "Vincenzo2@gmail.com",
        password: "12345678",
        state: "Casper Inc"
    },
    {
        name: "Jarret",
        background: "PROFESSIONAL",
        organization: "Ebert, Cartwright and Kilback",
        email: "Houston_OHara@yahoo.com",
        password: "12345678",
        state: "Rodriguez, Davis and Schulist"
    },
    {
        name: "Vanessa",
        background: "STUDENT",
        email: "Eileen.Kilback21@hotmail.com",
        password: "12345678",
        state: "Rutherford - Braun"
    },
    {
        name: "Wilfred",
        background: "OTHERS",
        email: "Myrtis15@gmail.com",
        password: "12345678",
        state: "Murphy, Balistreri and Yundt"
    }
];

export const admins: { 
    name: string; 
    email: string;
    password: string;
  }[] = [
    {
        name: "test",
        email: "test@gmail.com",
        password: "12345678",
    },
];