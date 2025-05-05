export type BlogType = {
  status: boolean;
  views: number;
  likes: number;
  publish_date: Date;
  thumbnail:String;
  score: number;
  tracking_id: number;
  reading_time: number;
  reviewer: string;
  user_id: number;
};

export type TranslationType = {
  blog_id: number;
  language_code: "en";
  title: string;
  content: string;
};

export type CategoryType = {
  category_id: number;
  name: String;
  slug: String;
} 

export type TagType = {
  tag_id: number;
  name: String;
  slug: String;
}

export type BlogCategoryType = {
  blog_id: number;
  category_id: number;
};

export type BlogTagType = {
  blog_id: number;
  tag_id: number;
};

// Dummy Data

export const blogs: BlogType[] = [
  {
    status: true,
    views: 100,
    likes: 20,
    publish_date: new Date("2024-12-29"),
    thumbnail:"https://res.cloudinary.com/dfxtsaanc/image/upload/v1732276270/cld-sample-4.jpg",
    score: 4.5,
    tracking_id: 12345,
    reading_time: 5,
    reviewer: "Rahul Sharma",
    user_id: 1,
  },
  {
    status: true,
    views: 150,
    likes: 25,
    publish_date: new Date("2024-12-30"),
    thumbnail:"https://res.cloudinary.com/dfxtsaanc/image/upload/v1732276270/cld-sample-4.jpg",
    score: 8.2,
    tracking_id: 67890,
    reading_time: 7,
    reviewer: "Priya Singh",
    user_id: 2,
  },
  {
    status: true,
    views: 200,
    likes: 30,
    publish_date: new Date("2024-12-31"),
    thumbnail:"https://res.cloudinary.com/dfxtsaanc/image/upload/v1732276270/cld-sample-4.jpg",
    score: 9.6,
    tracking_id: 54321,
    reading_time: 6,
    reviewer: "Amit Verma",
    user_id: 3,
  },
  {
    status: true,
    views: 120,
    likes: 18,
    publish_date: new Date("2025-01-02"),
    thumbnail:"https://res.cloudinary.com/dfxtsaanc/image/upload/v1732276270/cld-sample-4.jpg",
    score: 7.8,
    tracking_id: 23456,
    reading_time: 5,
    reviewer: "Nisha Gupta",
    user_id: 1,
  },
  {
    status: true,
    views: 180,
    likes: 22,
    publish_date: new Date("2025-01-03"),
    thumbnail:"https://res.cloudinary.com/dfxtsaanc/image/upload/v1732276270/cld-sample-4.jpg",
    score: 8.5,
    tracking_id: 98765,
    reading_time: 6,
    reviewer: "Anil Kapoor",
    user_id: 2,
  },
  {
    status: true,
    views: 250,
    likes: 35,
    publish_date: new Date("2025-01-04"),
    thumbnail:"https://res.cloudinary.com/dfxtsaanc/image/upload/v1732276270/cld-sample-4.jpg",
    score: 9.1,
    tracking_id: 65432,
    reading_time: 7,
    reviewer: "Sunita Mehta",
    user_id: 3,
  },
  {
    status: true,
    views: 90,
    likes: 15,
    publish_date: new Date("2025-01-05"),
    thumbnail:"https://res.cloudinary.com/dfxtsaanc/image/upload/v1732276270/cld-sample-4.jpg",
    score: 6.9,
    tracking_id: 11111,
    reading_time: 5,
    reviewer: "Ravi Patel",
    user_id: 1,
  },
  {
    status: true,
    views: 300,
    likes: 50,
    publish_date: new Date("2025-01-06"),
    thumbnail:"https://res.cloudinary.com/dfxtsaanc/image/upload/v1732276270/cld-sample-4.jpg",
    score: 9.8,
    tracking_id: 22222,
    reading_time: 9,
    reviewer: "Neha Agarwal",
    user_id: 2,
  },
  {
    status: true,
    views: 130,
    likes: 20,
    publish_date: new Date("2025-01-07"),
    thumbnail:"https://res.cloudinary.com/dfxtsaanc/image/upload/v1732276270/cld-sample-4.jpg",
    score: 7.2,
    tracking_id: 33333,
    reading_time: 6,
    reviewer: "Vinod Kumar",
    user_id: 3,
  },
  {
    status: true,
    views: 270,
    likes: 45,
    publish_date: new Date("2025-01-08"),
    thumbnail:"https://res.cloudinary.com/dfxtsaanc/image/upload/v1732276270/cld-sample-4.jpg",
    score: 9.4,
    tracking_id: 44444,
    reading_time: 8,
    reviewer: "Pooja Sharma",
    user_id: 1,
  },
  {
    status: true,
    views: 310,
    likes: 55,
    publish_date: new Date("2025-01-09"),
    thumbnail:"https://res.cloudinary.com/dfxtsaanc/image/upload/v1732276270/cld-sample-4.jpg",
    score: 9.9,
    tracking_id: 55555,
    reading_time: 10,
    reviewer: "Amitabh Bachchan",
    user_id: 2,
  },
  {
    status: true,
    views: 85,
    likes: 10,
    publish_date: new Date("2025-01-10"),
    thumbnail:"https://res.cloudinary.com/dfxtsaanc/image/upload/v1732276270/cld-sample-4.jpg",
    score: 6.5,
    tracking_id: 66666,
    reading_time: 4,
    reviewer: "Alok Yadav",
    user_id: 3,
  },
  {
    status: true,
    views: 190,
    likes: 28,
    publish_date: new Date("2025-01-11"),
    thumbnail:"https://res.cloudinary.com/dfxtsaanc/image/upload/v1732276270/cld-sample-4.jpg",
    score: 8.0,
    tracking_id: 77777,
    reading_time: 6,
    reviewer: "Jyoti Prakash",
    user_id: 3,
  },
  {
    status: true,
    views: 220,
    likes: 33,
    publish_date: new Date("2025-01-12"),
    thumbnail:"https://res.cloudinary.com/dfxtsaanc/image/upload/v1732276270/cld-sample-4.jpg",
    score: 8.6,
    tracking_id: 88888,
    reading_time: 7,
    reviewer: "Ramesh Kumar",
    user_id: 2,
  },
  {
    status: true,
    views: 400,
    likes: 70,
    publish_date: new Date("2025-01-13"),
    thumbnail:"https://res.cloudinary.com/dfxtsaanc/image/upload/v1732276270/cld-sample-4.jpg",
    score: 10.0,
    tracking_id: 99999,
    reading_time: 11,
    reviewer: "Deepika Padukone",
    user_id: 1,
  },
  {
    status: true,
    views: 150,
    likes: 22,
    publish_date: new Date("2025-01-14"),
    thumbnail:"https://res.cloudinary.com/dfxtsaanc/image/upload/v1732276270/cld-sample-4.jpg",
    score: 7.9,
    tracking_id: 11223,
    reading_time: 6,
    reviewer: "Sanjay Gupta",
    user_id: 2,
  },
  {
    status: true,
    views: 180,
    likes: 29,
    publish_date: new Date("2025-01-15"),
    thumbnail:"https://res.cloudinary.com/dfxtsaanc/image/upload/v1732276270/cld-sample-4.jpg",
    score: 8.3,
    tracking_id: 22334,
    reading_time: 7,
    reviewer: "Kiran Joshi",
    user_id: 3,
  },
  {
    status: true,
    views: 290,
    likes: 48,
    publish_date: new Date("2025-01-16"),
    thumbnail:"https://res.cloudinary.com/dfxtsaanc/image/upload/v1732276270/cld-sample-4.jpg",
    score: 9.3,
    tracking_id: 33445,
    reading_time: 8,
    reviewer: "Anupam Kher",
    user_id: 1,
  },
];
// Categories data
export const categories: CategoryType[] = [
  { category_id: 1, name: "Criminal Law", slug: "criminal-law" },
  { category_id: 2, name: "Civil Law", slug: "civil-law" },
  { category_id: 3, name: "Constitutional Law", slug: "constitutional-law" },
];

// Tags data
export const tags: TagType[] = [
  { tag_id: 1, name: "Judgement", slug: "judgement" },
  { tag_id: 2, name: "Legal Precedent", slug: "legal-precedent" },
  { tag_id: 3, name: "Case Study", slug: "case-study" },
];

// Blog_Categories data (connecting Blogs to Categories)
export const blogCategories: BlogCategoryType[] = [
  { blog_id: 1, category_id: 1 },
  { blog_id: 2, category_id: 2 },
  { blog_id: 3, category_id: 3 },
];

// Blog_Tags data (connecting Blogs to Tags)
export const blogTags: BlogTagType[] = [
  { blog_id: 1, tag_id: 1 },
  { blog_id: 2, tag_id: 2 },
  { blog_id: 3, tag_id: 3 },
];

// Translations
export const translations: TranslationType[] = blogs.map((blog, index) => ({
  blog_id: index + 1,
  language_code: "en",
  title: `Blog Post ${index + 1}`,
  content: JSON.stringify({
    intro: `This is the introduction for Blog Post ${index + 1}.`,
    body: `This is the detailed content for Blog Post ${index + 1}. It covers various insights and knowledge about different topics.`,
    conclusion: "This is the conclusion of the blog, summarizing key points.",
  }),
}));