export type UserType = { 
    name: string; 
    background:'PROFESSIONAL' | 'STUDENT' | 'OTHERS';
    organization?: string;
    mobile: string;
    email: string;
    password: string;
    state: string
    is_email_verified : Boolean
    is_mobile_verified : Boolean
  }
export const users:UserType [] = [
    {
        name: "Imogene",
        background: "PROFESSIONAL",
        organization: "Brekke LLC",
        mobile: "481-435-5097",
        email: "Carter_Romaguera@yahoo.com",
        password: "12345678",
        state: "Heaney and Sons",
        is_email_verified : true,
        is_mobile_verified : true
    },
    {
        name: "Ashlynn",
        background: "PROFESSIONAL",
        organization: "Abshire, O'Reilly and Mohr",
        mobile: "544-666-1522",
        email: "Keanu_Conn37@yahoo.com",
        password: "12345678",
        state: "Hickle - Farrell",
        is_email_verified : true,
        is_mobile_verified : true
    },
    {
        name: "Columbus",
        background: "OTHERS",
        organization: "Reichel - Lebsack",
        mobile: "845-390-5213",
        email: "Gwen.Herman@yahoo.com",
        password: "12345678",
        state: "Greenholt Group",
        is_email_verified : true,
        is_mobile_verified : true
    },
    {
        name: "Juanita",
        background: "STUDENT",
        organization: "Christiansen, Sauer and Hilll",
        mobile: "707-985-7873",
        email: "Westley_Herzog78@hotmail.com",
        password: "12345678",
        state: "Blick, Huel and Boyer",
        is_email_verified : true,
        is_mobile_verified : true
    },
    {
        name: "Ena",
        background: "STUDENT",
        organization: "Barrows - Mills",
        mobile: "292-399-0983",
        email: "Demond48@hotmail.com",
        password: "12345678",
        state: "Stark and Sons",
        is_email_verified : true,
        is_mobile_verified : true
    },
    {
        name: "Stacy",
        background: "OTHERS",
        organization: "Mann - Smitham",
        mobile: "367-950-5987",
        email: "Shana_Bechtelar27@yahoo.com",
        password: "12345678",
        state: "Turcotte Group",
        is_email_verified : true,
        is_mobile_verified : true
    },
    {
        name: "Milton",
        background: "OTHERS",
        organization: "Krajcik and Sons",
        mobile: "348-406-8726",
        email: "Vincenzo2@gmail.com",
        password: "12345678",
        state: "Casper Inc",
        is_email_verified : true,
        is_mobile_verified : true
    },
    {
        name: "Jarret",
        background: "PROFESSIONAL",
        organization: "Ebert, Cartwright and Kilback",
        mobile: "229-253-1790",
        email: "Houston_OHara@yahoo.com",
        password: "12345678",
        state: "Rodriguez, Davis and Schulist",
        is_email_verified : true,
        is_mobile_verified : true
    },
    {
        name: "Vanessa",
        background: "STUDENT",
        mobile: "204-499-2459",
        email: "Eileen.Kilback21@hotmail.com",
        password: "12345678",
        state: "Rutherford - Braun",
        is_email_verified : true,
        is_mobile_verified : true
    },
    {
        name: "Wilfred",
        background: "OTHERS",
        mobile: "610-398-2863",
        email: "Myrtis15@gmail.com",
        password: "12345678",
        state: "Murphy, Balistreri and Yundt",
        is_email_verified : true,
        is_mobile_verified : true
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