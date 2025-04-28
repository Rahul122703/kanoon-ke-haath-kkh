"use client";

import React, { useEffect, useState } from "react";
import { AppProvider } from "@/components/context";

import Navbar from "@/components/navbar/navbar";
import BlogHero from "@/components/blogHero.js";
import BlogContent from "@/components/BlogContent";
import Comment from "@/components/comment/comment";
import BlogCard from "@/components/blogcard/blogCards";
import Loader from "@/components/Loader";

import Sub from "@/components/sub/sub";
import Footer from "@/components/footer/footer";

const blogData = {
  mostviewed: true,
  title: "how to use messaging services for communication effectively",
  author: "Dr. Rahul Sharma",
  designation: "Research Scholar",
  date: "jan 2, 2025",
  reviewer: "prof. Rahul Sharma",
  lastEdited: "January 30, 2025",
  readingTime: "12 min read",
  image: "/resources/blogpage/bloghero/firstimage.jpg",
};

const languages = [
  "english",
  "hindi",
  "telugu",
  "marathi",
  "english",
  "english",
];

const chapters = [
  {
    chapter: "1",
    content: `
      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Non, dolorum, tenetur culpa voluptate perspiciatis assumenda temporibus a adipisci sed debitis porro reiciendis! Unde, earum perferendis! Numquam cum odio, deserunt necessitatibus, nostrum nisi sapiente cupiditate id porro accusamus quisquam dolorum doloremque quas fugiat accusantium recusandae quaerat explicabo neque architecto ipsam perspiciatis laborum error nesciunt. Tempore earum repudiandae voluptas accusantium iure molestias! Dolorem assumenda optio magnam omnis, nam sit doloribus et impedit magni eius aperiam adipisci officia, aspernatur quis vero mollitia! Ipsum, eveniet fugit! Unde suscipit dolore quas aliquam sequi voluptatum ex, odio saepe debitis minima reprehenderit possimus delectus velit mollitia optio?</p>
      <img src="/resources/blogpage/bloghero/secondimage.jpg" alt="Chapter 1 Image" class="rounded-lg shadow-md" />
      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Non, dolorum, tenetur culpa voluptate perspiciatis assumenda temporibus a adipisci sed debitis porro reiciendis! Unde, earum perferendis! Numquam cum odio, deserunt necessitatibus, nostrum nisi sapiente cupiditate id porro accusamus quisquam dolorum doloremque quas fugiat accusantium recusandae quaerat explicabo neque architecto ipsam perspiciatis laborum error nesciunt. Tempore earum repudiandae voluptas accusantium iure molestias! Dolorem assumenda optio magnam omnis, nam sit doloribus et impedit magni eius aperiam adipisci officia, aspernatur quis vero mollitia! Ipsum, eveniet fugit! Unde suscipit dolore quas aliquam sequi voluptatum ex, odio saepe debitis minima reprehenderit possimus delectus velit mollitia optio?
      Lorem ipsum dolor sit amet consectetur, adipisicing elit. Est dignissimos excepturi consectetur, doloribus cupiditate doloremque eveniet aspernatur vitae recusandae laborum temporibus deserunt itaque consequatur ea placeat libero assumenda. Culpa distinctio quidem minus unde autem tempora molestiae magnam earum laboriosam quas numquam aut laudantium cum soluta illum provident temporibus natus adipisci voluptatibus, ex quae nam! Qui obcaecati ratione, natus doloribus architecto tempora illum temporibus optio velit dolore soluta quia consequuntur magni, ad corrupti! Suscipit vel deleniti reiciendis iusto ullam et consequatur asperiores officiis dolore cumque soluta natus accusantium corporis reprehenderit eveniet ipsum consequuntur animi tenetur, incidunt odit aliquid. Deserunt architecto quis assumenda ex ullam neque provident debitis veniam accusantium perferendis aliquam odio voluptatibus saepe, incidunt minus cupiditate fuga porro reprehenderit temporibus sapiente, quo veritatis numquam. Magnam delectus expedita voluptate. Dolorum iure cum eaque unde magnam magni expedita optio? Quam molestiae vel porro, beatae dignissimos laudantium fuga tempore voluptates iure? Non delectus itaque ad, dolorum temporibus illo architecto, totam enim quidem laborum veritatis minus impedit, autem iusto corrupti eveniet ducimus quasi iste voluptates accusantium illum qui. Recusandae sunt ratione sapiente molestias natus, porro reprehenderit cumque veritatis quo! Quo quae quidem consequuntur quasi eum repudiandae quaerat et? Nulla quas dolore quam dolor magni commodi, cumque quasi ducimus molestias laudantium tempora magnam eius consequatur. Similique eligendi nisi laudantium ut debitis sequi tempore praesentium alias molestiae porro dolore doloribus nulla blanditiis, in libero. Saepe quod, expedita ab libero repellendus illo fugiat. Saepe a, deserunt, aut dolorum iste repudiandae maiores aliquid repellat fugit modi quae dolor tenetur debitis. Quos, itaque! Consequatur, laudantium? Voluptatibus repellendus adipisci corporis optio omnis. Nemo suscipit recusandae qui officia. Officiis ducimus rerum ex, laudantium iste natus veniam reiciendis dolorum sit corrupti magni illo repudiandae culpa, voluptatibus quibusdam, illum debitis minima vel ipsa consequuntur eum. Veniam, maiores. Cum suscipit id iure temporibus provident repellat doloribus voluptatem voluptates libero vitae cupiditate ipsum minus reiciendis possimus obcaecati, laboriosam blanditiis. Similique adipisci laborum ullam quae natus, hic corporis unde placeat, accusantium quia, facilis velit rerum odio iure harum neque! Architecto voluptatibus voluptatum quam, quisquam labore ipsa unde debitis ea expedita quaerat, assumenda repudiandae est porro autem veniam culpa aperiam. Vitae eaque saepe quaerat, voluptatum pariatur iure nostrum quas vero ea sit facilis laudantium facere quibusdam? Illum, ipsam quos blanditiis sequi ipsa esse aspernatur eos laudantium itaque numquam quod, vero quas non reprehenderit corporis, aut sunt quia ex voluptates error. Praesentium similique libero repellat velit modi nam!</p>
    `,
  },
  {
    chapter: "2",
    content: `
      <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Est dignissimos excepturi consectetur, doloribus cupiditate doloremque eveniet aspernatur vitae recusandae laborum temporibus deserunt itaque consequatur ea placeat libero assumenda. Culpa distinctio quidem minus unde autem tempora molestiae magnam earum laboriosam quas numquam aut laudantium cum soluta illum provident temporibus natus adipisci voluptatibus, ex quae nam! Qui obcaecati ratione, natus doloribus architecto tempora illum temporibus optio velit dolore soluta quia consequuntur magni, ad corrupti! Suscipit vel deleniti reiciendis iusto ullam et consequatur asperiores officiis dolore cumque soluta natus accusantium corporis reprehenderit eveniet ipsum consequuntur animi tenetur,
      <img src="/resources/blogpage/bloghero/secondimage.jpg" alt="Chapter 1 Image" class="rounded-lg shadow-md" /> incidunt odit aliquid. Deserunt architecto quis assumenda ex ullam neque provident debitis veniam accusantium perferendis aliquam odio voluptatibus saepe, incidunt minus cupiditate fuga porro reprehenderit temporibus sapiente, quo veritatis numquam. Magnam delectus expedita voluptate. Dolorum iure cum eaque unde magnam magni expedita optio? Quam molestiae vel porro, beatae dignissimos laudantium fuga tempore voluptates iure? Non delectus itaque ad, dolorum temporibus illo architecto, totam enim quidem laborum veritatis minus impedit, autem iusto corrupti eveniet ducimus quasi iste voluptates accusantium illum qui. Recusandae sunt ratione sapiente molestias natus, porro reprehenderit cumque veritatis quo! Quo quae quidem consequuntur quasi eum repudiandae quaerat et? Nulla quas dolore quam dolor magni commodi, cumque quasi ducimus molestias laudantium tempora magnam eius consequatur. Similique eligendi nisi laudantium ut debitis sequi tempore praesentium alias molestiae porro dolore doloribus nulla blanditiis, in libero. Saepe quod, expedita ab libero repellendus illo fugiat. Saepe a, deserunt, aut dolorum iste repudiandae maiores aliquid repellat fugit modi quae dolor tenetur debitis. Quos, itaque! Consequatur, laudantium? Voluptatibus repellendus adipisci corporis optio omnis. Nemo suscipit recusandae qui officia. Officiis ducimus rerum ex, laudantium iste natus veniam reiciendis dolorum sit corrupti magni illo repudiandae culpa, voluptatibus quibusdam, illum debitis minima vel ipsa consequuntur eum. Veniam, maiores. Cum suscipit id iure temporibus provident repellat doloribus voluptatem voluptates libero vitae cupiditate ipsum minus reiciendis possimus obcaecati, laboriosam blanditiis. Similique adipisci laborum ullam quae natus, hic corporis unde placeat, accusantium quia, facilis velit rerum odio iure harum neque! Architecto voluptatibus voluptatum quam, quisquam labore ipsa unde debitis ea expedita quaerat, assumenda repudiandae est porro autem veniam culpa aperiam. Vitae eaque saepe quaerat, voluptatum pariatur iure nostrum quas vero ea sit facilis laudantium facere quibusdam? Illum, ipsam quos blanditiis sequi ipsa esse aspernatur eos laudantium itaque numquam quod, vero quas non reprehenderit corporis, aut sunt quia ex voluptates error. Praesentium similique libero repellat velit modi nam!</p>
    `,
  },
  {
    chapter: "3",
    content: `
      <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Est dignissimos excepturi consectetur, doloribus cupiditate doloremque eveniet aspernatur vitae recusandae laborum temporibus deserunt itaque consequatur ea placeat libero assumenda. Culpa distinctio quidem minus unde autem tempora molestiae magnam earum laboriosam quas numquam aut laudantium cum soluta illum provident temporibus natus adipisci voluptatibus, ex quae nam! Qui obcaecati ratione, natus doloribus architecto tempora illum temporibus optio velit dolore soluta quia consequuntur magni, ad corrupti! Suscipit vel deleniti reiciendis iusto ullam et consequatur asperiores officiis dolore cumque soluta natus accusantium corporis reprehenderit eveniet ipsum consequuntur animi tenetur, incidunt odit aliquid. Deserunt architecto quis assumenda ex ullam neque provident debitis veniam accusantium perferendis aliquam odio voluptatibus saepe, incidunt minus cupiditate fuga porro reprehenderit temporibus sapiente, quo veritatis numquam. Magnam delectus expedita voluptate. Dolorum iure cum eaque unde magnam magni expedita optio? Quam molestiae vel porro, beatae dignissimos laudantium fuga tempore voluptates iure? Non delectus itaque ad, dolorum temporibus illo architecto, totam enim quidem laborum veritatis minus impedit, autem iusto corrupti eveniet ducimus quasi iste voluptates accusantium illum qui. Recusandae sunt ratione sapiente molestias natus, porro reprehenderit cumque veritatis quo! Quo quae quidem consequuntur quasi eum repudiandae quaerat et? Nulla quas dolore quam dolor magni commodi, cumque quasi ducimus molestias laudantium tempora magnam eius consequatur. Similique eligendi nisi laudantium ut debitis sequi tempore praesentium alias molestiae porro dolore doloribus nulla blanditiis, in libero. Saepe quod, expedita ab libero repellendus illo fugiat. Saepe a, deserunt, aut dolorum iste repudiandae maiores aliquid repellat fugit modi quae dolor tenetur debitis. Quos, itaque! Consequatur, laudantium? Voluptatibus repellendus adipisci corporis optio omnis. Nemo suscipit recusandae qui officia. Officiis ducimus rerum ex, laudantium iste natus veniam reiciendis dolorum sit corrupti magni illo repudiandae culpa, voluptatibus quibusdam, illum debitis minima vel ipsa consequuntur eum. Veniam, maiores. Cum suscipit id iure <img src="/resources/blogpage/bloghero/secondimage.jpg" alt="Chapter 1 Image" class="rounded-lg shadow-md" />
      temporibus provident repellat doloribus voluptatem voluptates libero vitae cupiditate ipsum minus reiciendis possimus obcaecati, laboriosam blanditiis. Similique adipisci laborum ullam quae natus, hic corporis unde placeat, accusantium quia, facilis velit rerum odio iure harum neque! Architecto voluptatibus voluptatum quam, quisquam labore ipsa unde debitis ea expedita quaerat, assumenda repudiandae est porro autem veniam culpa aperiam. Vitae eaque saepe quaerat, voluptatum pariatur iure nostrum quas vero ea sit facilis laudantium facere quibusdam? Illum, ipsam quos blanditiis sequi ipsa esse aspernatur eos laudantium itaque numquam quod, vero quas non reprehenderit corporis, aut sunt quia ex voluptates error. Praesentium similique libero repellat velit modi nam!</p>
    `,
  },
  {
    chapter: "4",
    content: `
      <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Est dignissimos excepturi consectetur, doloribus cupiditate doloremque eveniet aspernatur vitae recusandae laborum temporibus deserunt itaque consequatur ea placeat libero assumenda. Culpa distinctio quidem minus unde autem tempora molestiae magnam earum laboriosam quas numquam aut laudantium cum soluta illum provident temporibus natus adipisci voluptatibus, ex quae nam! Qui obcaecati ratione, natus doloribus architecto tempora illum temporibus optio velit dolore soluta quia consequuntur magni, ad corrupti! Suscipit vel deleniti reiciendis iusto ullam et consequatur asperiores officiis dolore cumque soluta natus accusantium corporis reprehenderit eveniet ipsum consequuntur animi tenetur, incidunt odit aliquid. Deserunt architecto quis assumenda ex ullam neque provident debitis veniam accusantium perferendis aliquam odio voluptatibus saepe, incidunt minus cupiditate fuga porro reprehenderit temporibus sapiente, quo veritatis numquam. Magnam delectus expedita voluptate. Dolorum iure cum eaque unde magnam magni expedita optio? Quam molestiae vel porro, beatae dignissimos laudantium fuga tempore voluptates iure? Non delectus itaque ad, dolorum temporibus illo architecto, totam enim quidem laborum veritatis minus impedit, autem iusto corrupti eveniet ducimus quasi iste voluptates accusantium illum qui. Recusandae sunt ratione sapiente molestias natus, porro reprehenderit cumque veritatis quo! Quo quae quidem consequuntur quasi eum repudiandae quaerat et? Nulla quas dolore quam dolor magni commodi, cumque quasi ducimus molestias laudantium tempora magnam eius consequatur. Similique eligendi nisi laudantium ut debitis sequi tempore praesentium alias molestiae porro dolore doloribus nulla blanditiis, in libero. Saepe quod, expedita ab libero repellendus illo fugiat. Saepe a, deserunt, aut dolorum iste repudiandae maiores aliquid repellat fugit modi quae dolor tenetur debitis. Quos, itaque! Consequatur, laudantium? Voluptatibus repellendus adipisci corporis optio omnis. Nemo suscipit recusandae qui officia. Officiis ducimus rerum ex, laudantium iste natus veniam reiciendis dolorum sit corrupti magni illo repudiandae culpa, voluptatibus quibusdam, illum debitis minima vel ipsa consequuntur eum. Veniam, maiores. Cum suscipit id iure temporibus provident repellat doloribus voluptatem voluptates libero vitae cupiditate ipsum minus reiciendis possimus obcaecati, laboriosam blanditiis. Similique adipisci laborum ullam quae natus, hic corporis unde placeat, accusantium quia, facilis velit rerum odio iure harum neque! Architecto voluptatibus voluptatum quam, quisquam labore ipsa unde debitis ea expedita quaerat, assumenda repudiandae est porro autem veniam culpa aperiam. Vitae eaque saepe quaerat, voluptatum pariatur iure nostrum quas vero ea sit facilis laudantium facere quibusdam? Illum, ipsam quos blanditiis sequi ipsa esse aspernatur eos laudantium itaque numquam quod, vero quas non reprehenderit corporis, aut sunt quia ex voluptates error. Praesentium similique libero repellat velit modi nam!</p>
    `,
  },
  {
    chapter: "5",
    content: `
      <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Est dignissimos excepturi consectetur, doloribus cupiditate doloremque eveniet aspernatur vitae recusandae laborum temporibus deserunt itaque consequatur ea placeat libero assumenda. Culpa distinctio quidem minus unde autem tempora molestiae magnam earum laboriosam quas numquam aut laudantium cum soluta illum provident temporibus natus adipisci voluptatibus, ex quae nam! Qui obcaecati ratione, natus doloribus architecto tempora illum temporibus optio velit dolore soluta quia consequuntur magni, ad corrupti! Suscipit vel deleniti reiciendis iusto ullam et consequatur asperiores officiis dolore cumque soluta natus accusantium corporis reprehenderit eveniet ipsum consequuntur animi tenetur, incidunt odit aliquid. Deserunt architecto quis assumenda ex ullam neque provident debitis veniam accusantium perferendis aliquam odio voluptatibus saepe, incidunt minus cupiditate fuga porro reprehenderit temporibus sapiente, quo veritatis numquam. Magnam delectus expedita voluptate. Dolorum iure cum eaque unde magnam magni expedita optio? Quam molestiae vel porro, beatae dignissimos laudantium fuga tempore voluptates iure? Non delectus itaque ad, dolorum temporibus illo architecto, totam enim quidem laborum veritatis minus impedit, autem iusto corrupti eveniet ducimus quasi iste voluptates accusantium illum qui. Recusandae sunt ratione sapiente molestias natus, porro reprehenderit cumque veritatis quo! Quo quae quidem consequuntur quasi eum repudiandae quaerat et? Nulla quas dolore quam dolor magni commodi, cumque quasi ducimus molestias laudantium tempora magnam eius consequatur. Similique eligendi nisi laudantium ut debitis sequi tempore praesentium alias molestiae porro dolore doloribus nulla blanditiis, in libero. Saepe quod, expedita ab libero repellendus illo fugiat. Saepe a, deserunt, aut dolorum iste repudiandae maiores aliquid repellat fugit modi quae dolor tenetur debitis. Quos, itaque! Consequatur, laudantium? Voluptatibus repellendus adipisci corporis optio omnis. Nemo suscipit recusandae qui officia. Officiis ducimus rerum ex, laudantium iste natus veniam reiciendis dolorum sit corrupti magni illo repudiandae culpa, voluptatibus quibusdam, illum debitis minima vel ipsa consequuntur eum. Veniam, maiores. Cum suscipit id iure temporibus provident repellat doloribus voluptatem voluptates libero vitae cupiditate ipsum minus reiciendis possimus obcaecati, laboriosam blanditiis. Similique adipisci laborum ullam quae natus, hic corporis unde placeat, accusantium quia, facilis velit rerum odio iure harum neque! Architecto voluptatibus voluptatum quam, quisquam labore ipsa unde debitis ea expedita quaerat, assumenda repudiandae est porro autem veniam culpa aperiam. Vitae eaque saepe quaerat, voluptatum pariatur iure nostrum quas vero ea sit facilis laudantium facere quibusdam? Illum, ipsam quos blanditiis sequi ipsa esse aspernatur eos laudantium itaque numquam quod, vero quas non reprehenderit corporis, aut sunt quia ex voluptates error. Praesentium similique libero repellat velit modi nam!</p>
    `,
  },
  {
    chapter: "6",
    content: `
      <p>Lorem 
      <img src="/resources/blogpage/bloghero/secondimage.jpg" alt="Chapter 1 Image" class="rounded-lg shadow-md" />
      ipsum dolor sit amet consectetur, adipisicing elit. Est dignissimos excepturi consectetur, doloribus cupiditate doloremque eveniet aspernatur vitae recusandae laborum temporibus deserunt itaque consequatur ea placeat libero assumenda. Culpa distinctio quidem minus unde autem tempora molestiae magnam earum laboriosam quas numquam aut laudantium cum soluta illum provident temporibus natus adipisci voluptatibus, ex quae nam! Qui obcaecati ratione, natus doloribus architecto tempora illum temporibus optio velit dolore soluta quia consequuntur magni, ad corrupti! Suscipit vel deleniti reiciendis iusto ullam et consequatur asperiores officiis dolore cumque soluta natus accusantium corporis reprehenderit eveniet ipsum consequuntur animi tenetur, incidunt odit aliquid. Deserunt architecto quis assumenda ex ullam neque provident debitis veniam accusantium perferendis aliquam odio voluptatibus saepe, incidunt minus cupiditate fuga porro reprehenderit temporibus sapiente, quo veritatis numquam. Magnam delectus expedita voluptate. Dolorum iure cum eaque unde magnam magni expedita optio? Quam molestiae vel porro, beatae dignissimos laudantium fuga tempore voluptates iure? Non delectus itaque ad, dolorum temporibus illo architecto, totam enim quidem laborum veritatis minus impedit, autem iusto corrupti eveniet ducimus quasi iste voluptates accusantium illum qui. Recusandae sunt ratione sapiente molestias natus, porro reprehenderit cumque veritatis quo! Quo quae quidem consequuntur quasi eum repudiandae quaerat et? Nulla quas dolore quam dolor magni commodi, cumque quasi ducimus molestias laudantium tempora magnam eius consequatur. Similique eligendi nisi laudantium ut debitis sequi tempore praesentium alias molestiae porro dolore doloribus nulla blanditiis, in libero. Saepe quod, expedita ab libero repellendus illo fugiat. Saepe a, deserunt, aut dolorum iste repudiandae maiores aliquid repellat fugit modi quae dolor tenetur debitis. Quos, itaque! Consequatur, laudantium? Voluptatibus repellendus adipisci corporis optio omnis. Nemo suscipit recusandae qui officia. Officiis ducimus rerum ex, laudantium iste natus veniam reiciendis dolorum sit corrupti magni illo repudiandae culpa, voluptatibus quibusdam, illum debitis minima vel ipsa consequuntur eum. Veniam, maiores. Cum suscipit id iure temporibus provident repellat doloribus voluptatem voluptates libero vitae cupiditate ipsum minus reiciendis possimus obcaecati, laboriosam blanditiis. Similique adipisci laborum ullam quae natus, hic corporis unde placeat, accusantium quia, facilis velit rerum odio iure harum neque! Architecto voluptatibus voluptatum quam, quisquam labore ipsa unde debitis ea expedita quaerat, assumenda repudiandae est porro autem veniam culpa aperiam. Vitae eaque saepe quaerat, voluptatum pariatur iure nostrum quas vero ea sit facilis laudantium facere quibusdam? Illum, ipsam quos blanditiis sequi ipsa esse aspernatur eos laudantium itaque numquam quod, vero quas non reprehenderit corporis, aut sunt quia ex voluptates error. Praesentium similique libero repellat velit modi nam!</p>
    `,
  },
  {
    chapter: "7",
    content: `
      <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Est dignissimos excepturi consectetur, doloribus cupiditate doloremque eveniet aspernatur vitae recusandae laborum temporibus deserunt itaque consequatur ea placeat libero assumenda. Culpa distinctio quidem minus unde autem tempora molestiae magnam earum laboriosam quas numquam aut laudantium cum soluta illum provident temporibus natus adipisci voluptatibus, ex quae nam! Qui obcaecati ratione, natus doloribus architecto tempora illum temporibus optio velit dolore soluta quia consequuntur magni, ad corrupti! Suscipit vel deleniti reiciendis iusto ullam et consequatur asperiores officiis dolore cumque soluta natus accusantium corporis reprehenderit eveniet ipsum consequuntur animi tenetur, incidunt odit aliquid. Deserunt architecto quis assumenda ex ullam neque provident debitis veniam accusantium perferendis aliquam odio voluptatibus saepe, incidunt minus cupiditate fuga porro reprehenderit temporibus sapiente, quo veritatis numquam. Magnam delectus expedita voluptate. Dolorum iure cum eaque unde magnam magni expedita optio? Quam molestiae vel porro, beatae dignissimos laudantium fuga tempore voluptates iure? Non delectus itaque ad, dolorum temporibus illo architecto, totam enim quidem laborum veritatis minus impedit, autem iusto corrupti eveniet ducimus quasi iste voluptates accusantium illum qui. Recusandae sunt ratione sapiente molestias natus, porro reprehenderit cumque veritatis quo! Quo quae quidem consequuntur quasi eum repudiandae quaerat et? Nulla quas dolore quam dolor magni commodi, cumque quasi ducimus molestias laudantium tempora magnam eius consequatur. Similique eligendi nisi laudantium ut debitis sequi tempore praesentium alias molestiae porro dolore doloribus nulla blanditiis, in libero. Saepe quod, expedita ab libero repellendus illo fugiat. Saepe a, deserunt, aut dolorum iste repudiandae maiores aliquid repellat fugit modi quae dolor tenetur debitis. Quos, itaque! Consequatur, laudantium? Voluptatibus repellendus adipisci corporis optio omnis. Nemo suscipit recusandae qui officia. Officiis ducimus rerum ex, laudantium iste natus veniam reiciendis dolorum sit corrupti magni illo repudiandae culpa, voluptatibus quibusdam, illum debitis minima vel ipsa consequuntur eum. Veniam, maiores. Cum suscipit id iure temporibus provident repellat doloribus voluptatem voluptates libero vitae cupiditate ipsum minus reiciendis possimus obcaecati, laboriosam blanditiis. Similique adipisci laborum ullam quae natus, hic corporis unde placeat, accusantium quia, facilis velit rerum odio iure harum neque! Architecto voluptatibus voluptatum quam, quisquam labore ipsa unde debitis ea expedita quaerat, assumenda repudiandae est porro autem veniam culpa aperiam. Vitae eaque saepe quaerat, voluptatum pariatur iure nostrum quas vero ea sit facilis laudantium facere quibusdam? Illum, ipsam quos blanditiis sequi ipsa esse aspernatur eos laudantium itaque numquam quod, vero quas non reprehenderit corporis, aut sunt quia ex voluptates error. Praesentium similique libero repellat velit modi nam!</p>
    `,
  },
  {
    chapter: "8",
    content: `
      <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Est dignissimos excepturi consectetur, doloribus cupiditate doloremque eveniet aspernatur vitae recusandae laborum temporibus deserunt itaque consequatur ea placeat libero assumenda. Culpa distinctio quidem minus unde autem tempora molestiae magnam earum laboriosam quas numquam aut laudantium cum soluta illum provident temporibus natus adipisci voluptatibus, ex quae nam! Qui obcaecati ratione, natus doloribus architecto tempora illum temporibus optio velit dolore soluta quia consequuntur magni, ad corrupti! Suscipit vel deleniti reiciendis iusto ullam et consequatur asperiores officiis dolore cumque soluta natus accusantium corporis reprehenderit eveniet ipsum consequuntur animi tenetur, incidunt odit aliquid. Deserunt architecto quis assumenda ex ullam neque provident debitis veniam accusantium perferendis aliquam odio voluptatibus saepe, incidunt minus cupiditate fuga porro reprehenderit temporibus sapiente, quo veritatis numquam. Magnam delectus expedita voluptate. Dolorum iure cum eaque unde magnam magni expedita optio? Quam molestiae vel porro, beatae dignissimos laudantium fuga tempore voluptates iure? Non delectus itaque ad, dolorum temporibus illo architecto, totam enim quidem laborum veritatis minus impedit, autem iusto corrupti eveniet ducimus quasi iste voluptates accusantium illum qui. Recusandae sunt ratione sapiente molestias natus, porro reprehenderit cumque veritatis quo! Quo quae quidem consequuntur quasi eum repudiandae quaerat et? Nulla quas dolore quam dolor magni commodi, cumque quasi ducimus molestias laudantium tempora magnam eius consequatur. Similique eligendi nisi laudantium ut debitis sequi tempore praesentium alias molestiae porro dolore doloribus nulla blanditiis, in libero. Saepe quod, expedita ab libero repellendus illo fugiat. Saepe a, deserunt, aut dolorum iste repudiandae maiores aliquid repellat fugit modi quae dolor tenetur debitis. Quos, itaque! Consequatur, laudantium? Voluptatibus repellendus adipisci corporis optio omnis. Nemo suscipit recusandae qui officia. Officiis ducimus rerum ex, laudantium iste natus veniam reiciendis dolorum sit corrupti magni illo repudiandae culpa, voluptatibus quibusdam, illum debitis minima vel ipsa consequuntur eum. Veniam, maiores. Cum suscipit id iure temporibus provident repellat doloribus voluptatem voluptates libero vitae cupiditate ipsum minus reiciendis possimus obcaecati, laboriosam blanditiis. Similique adipisci laborum ullam quae natus, hic corporis unde placeat, accusantium quia, facilis velit rerum odio iure harum neque! Architecto voluptatibus voluptatum quam, quisquam labore ipsa unde debitis ea expedita quaerat, assumenda repudiandae est porro autem veniam culpa aperiam. Vitae eaque saepe quaerat, voluptatum pariatur iure nostrum quas vero ea sit facilis laudantium facere quibusdam? Illum, ipsam quos blanditiis sequi ipsa esse aspernatur eos laudantium itaque numquam quod, vero quas non reprehenderit corporis, aut sunt quia ex voluptates error. Praesentium similique libero repellat velit modi nam!</p>
    `,
  },
];

const commentsData = [
  {
    username: "Aarav Sharma",
    content:
      "Bahut hi gyanvardhak blog! Ise padhkar mujhe vishay ko samajhne mein madad mili. Dhanyavad!",
  },
  {
    username: "Siya Verma",
    content:
      "Yeh blog bahut accha laga! Mujhe naye tareeke se sochne ka moka mila.",
  },
  {
    username: "Rajesh Gupta",
    content:
      "Aapka likhne ka tareeka bahut prabhavit karne wala hai. Aise hi likhte rahiye!",
  },
  {
    username: "Priya Iyer",
    content:
      "Blog ka content bahut interesting tha! Mujhe is topic par aur bhi blogs padne ka man ho raha hai.",
  },
];

const cardData = [
  {
    category: "related blogs",
    cards: [
      {
        id: 1,
        title: "Name of the Blog",
        description:
          "Lorem Ipsum is simply dummy text of the printing and typesetting industry....",
        image: "path/to/image1.jpg",
      },
      {
        id: 2,
        title: "Name of the Blog",
        description:
          "Lorem Ipsum is simply dummy text of the printing and typesetting industry....",
        image: "path/to/image2.jpg",
      },
      {
        id: 3,
        title: "Name of the Blog",
        description:
          "Lorem Ipsum is simply dummy text of the printing and typesetting industry....",
        image: "path/to/image3.jpg",
      },
      {
        id: 4,
        title: "Name of the Blog",
        description:
          "Lorem Ipsum is simply dummy text of the printing and typesetting industry....",
        image: "path/to/image4.jpg",
      },
    ],
  },
];

const Blogs = () => {
  const [loading, setLoading] = useState(true);
  const [chapters, setChapters] = useState([]);

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 500);

    const storedChapters = localStorage.getItem("blogChapters"); // instead query the backend for the data basaed on the blog ID
    if (storedChapters) {
      setChapters(JSON.parse(storedChapters));
    }
  }, []);

  return (
    <AppProvider>
      <Navbar />
      {loading ? (
        <Loader />
      ) : (
        <>
          <BlogHero blogData={blogData} languages={languages} />
          <BlogContent chapters={chapters} />
          <div className="flex flex-col border border-none max-w-[75rem] w-full m-auto mt-6 p-4">
            <span className="font-bold text-3xl">Comments</span>
            <div className="flex flex-row overflow-x-scroll w-full p-2 rounded-lg border border-none scrollbar-hide">
              {commentsData.map((comment, index) => (
                <Comment
                  key={index}
                  username={comment.username}
                  content={comment.content}
                />
              ))}
            </div>
          </div>
          <BlogCard cardData={cardData} />
          <Sub />
          <Footer />
        </>
      )}
    </AppProvider>
  );
};

export default Blogs;
