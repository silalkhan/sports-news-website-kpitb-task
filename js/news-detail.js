"use strict";

// Front-end mock records; replace getArticleById with an API request when ready.
const newsArticles = {
  trending: {
    id: "trending",
    source: "Trending News",
    category: "Horse Racing",
    date: "June 10, 2026",
    dateTime: "2026-06-10",
    title: "6-Year-Old Horse Dies at Belmont Park After Race Injury",
    author: "Sports News Team",
    role: "News Desk",
    readingTime: "2 min read",
    image: "images/race-hose 1.png",
    imageAlt: "Racehorses competing on a track",
    likes: 120,
    comments: 35,
    paragraphs: [
      "A horse racing story has drawn attention from the sports community following an incident at Belmont Park. The news has raised concern among racing fans and those who follow the sport.",
      "Horse racing events require careful attention to the safety and well-being of the animals. Updates about the incident and any official findings remain important for the racing community.",
      "Stay connected with Sports News for further updates and the latest developments from the world of horse racing.",
    ],
    relatedIds: ["taekwondo", "sports", "cricket"],
  },
  taekwondo: {
    id: "taekwondo",
    source: "Recent News",
    category: "Taekwondo",
    date: "June 10, 2026",
    dateTime: "2026-06-10",
    title: "Baku 2023 World Taekwondo Championships",
    author: "Sports News Team",
    role: "News Desk",
    readingTime: "2 min read",
    image: "images/recent-new/karate-fighters 1.png",
    imageAlt: "Athlete competing in a martial arts tournament",
    likes: 120,
    comments: 35,
    paragraphs: [
      "The World Taekwondo Championships bring together athletes from around the world to compete in one of the sport's major international events.",
      "The championships give competitors a chance to test their skills, discipline and preparation against athletes from different national teams.",
      "Sports News will continue to follow major taekwondo events and share updates as results and official information become available.",
    ],
    relatedIds: ["trending", "sports", "golf"],
  },
  sports: {
    id: "sports",
    source: "Recent News",
    category: "Sports",
    date: "June 09, 2026",
    dateTime: "2026-06-09",
    title: "Latest Updates from the World of Sports",
    author: "Sports News Team",
    role: "News Desk",
    readingTime: "2 min read",
    image: "images/recent-new/Image-polar.png",
    imageAlt: "Athlete preparing for a sporting event",
    likes: 120,
    comments: 35,
    paragraphs: [
      "The sporting calendar continues to bring together competitions, athletes and fans across a wide range of disciplines.",
      "From preparations and team news to results on the field, each event adds new developments for supporters to follow.",
      "This page collects updates from across the sporting world. Check back as new reports and confirmed information are added.",
    ],
    relatedIds: ["trending", "taekwondo", "cricket"],
  },
  golf: {
    id: "golf",
    source: "Recent News",
    category: "Golf",
    date: "June 08, 2026",
    dateTime: "2026-06-08",
    title: "Latest Golf News and Updates",
    author: "Sports News Team",
    role: "News Desk",
    readingTime: "2 min read",
    image: "images/recent-new/Image-goft.png",
    imageAlt: "Golf ball on a course",
    likes: 120,
    comments: 35,
    paragraphs: [
      "Golf fans follow tournament play, player performances and changes in the competitive calendar throughout the season.",
      "Course conditions and steady play can shape each round, keeping tournaments engaging from the opening tee to the final hole.",
      "Follow Sports News for further golf coverage, including event updates and results as they are confirmed.",
    ],
    relatedIds: ["trending", "taekwondo", "cricket"],
  },
  cricket: {
    id: "cricket",
    source: "Recent News",
    category: "Cricket",
    date: "June 07, 2026",
    dateTime: "2026-06-07",
    title: "Latest Cricket News and Updates",
    author: "Sports News Team",
    role: "News Desk",
    readingTime: "2 min read",
    image: "images/recent-new/Image-cricket.png",
    imageAlt: "Cricket ball on the field",
    likes: 120,
    comments: 35,
    paragraphs: [
      "Cricket supporters follow match schedules, team developments and individual performances across the sport's many formats.",
      "Every fixture brings its own contest, with conditions and decisions shaping the way a match unfolds.",
      "Sports News will share further cricket coverage and confirmed results as the season continues.",
    ],
    relatedIds: ["trending", "sports", "golf"],
  },
};

function getArticleById(id) {
  return newsArticles[id] || newsArticles.trending;
}

function createTextElement(tagName, className, text) {
  const element = document.createElement(tagName);
  element.className = className;
  element.textContent = text;
  return element;
}

function createNewsLink(article, className) {
  const link = document.createElement("a");
  link.className = className;
  link.href = `news-detail.html?id=${encodeURIComponent(article.id)}`;
  return link;
}

function createSidebarCard(article) {
  const link = createNewsLink(article, "sidebar-news-card");
  const image = document.createElement("img");
  image.src = article.image;
  image.alt = article.imageAlt;
  image.loading = "lazy";

  const info = document.createElement("div");
  info.className = "sidebar-news-info";
  info.append(
    createTextElement("span", "", article.category),
    createTextElement("h3", "", article.title),
  );

  link.append(image, info);
  return link;
}

function createRelatedCard(article) {
  const column = document.createElement("div");
  column.className = "col";

  const link = createNewsLink(article, "related-news-card");
  const image = document.createElement("img");
  image.src = article.image;
  image.alt = article.imageAlt;
  image.loading = "lazy";

  const info = document.createElement("div");
  info.className = "related-news-info";
  info.append(
    createTextElement("span", "", article.category),
    createTextElement("h3", "", article.title),
  );

  const date = document.createElement("time");
  date.dateTime = article.dateTime;
  date.textContent = article.date;
  info.append(date);
  link.append(image, info);
  column.append(link);
  return column;
}

const requestedId = new URLSearchParams(window.location.search).get("id");
const article = getArticleById(requestedId);

document.title = `${article.title} | Sports News`;
document.getElementById("article-source").textContent = article.source;
document.getElementById("article-category").textContent = article.category;
document.getElementById("article-date").textContent = article.date;
document.getElementById("article-date").dateTime = article.dateTime;
document.getElementById("article-title").textContent = article.title;
document.getElementById("article-author").textContent = article.author;
document.getElementById("article-role").textContent = article.role;
document.getElementById("article-reading-time").textContent =
  article.readingTime;

const articleImage = document.getElementById("article-image");
articleImage.src = article.image;
articleImage.alt = article.imageAlt;

const articleBody = document.getElementById("article-body");
articleBody.replaceChildren(
  ...article.paragraphs.map((paragraph, index) => {
    const element = document.createElement("p");
    if (index === 0) element.className = "article-lead";
    element.textContent = paragraph;
    return element;
  }),
);

const recentNewsList = document.getElementById("recent-news-list");
const recentArticles = Object.values(newsArticles).filter(
  (item) => item.id !== article.id,
);
recentNewsList.replaceChildren(...recentArticles.map(createSidebarCard));

const relatedNewsList = document.getElementById("related-news-list");
const relatedArticles = article.relatedIds
  .map((id) => newsArticles[id])
  .filter((item) => item && item.id !== article.id);
relatedNewsList.replaceChildren(...relatedArticles.map(createRelatedCard));

let likeCount = article.likes;
let liked = false;
const likeButton = document.getElementById("like-button");
const likeCountElement = document.getElementById("like-count");
likeCountElement.textContent = likeCount;

likeButton.addEventListener("click", () => {
  liked = !liked;
  likeCount += liked ? 1 : -1;
  likeCountElement.textContent = likeCount;
  likeButton.classList.toggle("liked", liked);
  likeButton.setAttribute("aria-pressed", String(liked));
  likeButton.querySelector("i").className = liked
    ? "bi bi-heart-fill"
    : "bi bi-heart";
});

let commentCount = article.comments;
const commentCountElement = document.getElementById("comment-count");
const commentForm = document.getElementById("comment-form");
const commentInput = document.getElementById("comment-input");
const commentsList = document.getElementById("comments-list");
commentCountElement.textContent = commentCount;

commentForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const message = commentInput.value.trim();
  if (!message) return;

  const comment = document.createElement("div");
  comment.className = "comment-item";

  const avatar = createTextElement("div", "comment-avatar", "Y");
  const details = document.createElement("div");
  details.className = "comment-details";
  details.append(
    createTextElement("h3", "", "You"),
    createTextElement("p", "", message),
  );

  comment.append(avatar, details);
  commentsList.prepend(comment);
  commentCountElement.textContent = ++commentCount;
  commentInput.value = "";
});

document
  .getElementById("newsletter-form")
  .addEventListener("submit", (event) => {
    event.preventDefault();
    alert("Thank you for subscribing!");
    event.target.reset();
  });
