// Sample article data. Later this can come from the backend/API.

const newsData = {
  trending: {
    category: "HORSE RACING",
    date: "JUNE 10, 2026",
    title: "6-Year-Old Horse Dies at Belmont Park After Race Injury",
    image: "images/race-hose 1.png",
    likes: 120,
    comments: 35,
    paragraphs: [
      "A horse racing story has drawn attention from the sports community following an incident at Belmont Park. The news has raised concern among racing fans and those who follow the sport.",
      "Horse racing events require careful attention to the safety and well-being of the animals. Updates about the incident and any official findings remain important for the racing community.",
      "Stay connected with Sports News for further updates and the latest developments from the world of horse racing.",
    ],
  },

  taekwondo: {
    category: "TAEKWONDO",
    date: "JUNE 10, 2026",
    title: "Baku 2023 World Taekwondo Championships",
    image: "images/recent-new/karate-fighters 1.png",
    likes: 120,
    comments: 35,
    paragraphs: [
      "The World Taekwondo Championships bring together talented athletes from around the world to compete at the highest level.",
      "The competition features exciting matches, impressive techniques and strong performances from participating teams.",
      "Follow the latest Taekwondo news, results and highlights with Sports News.",
    ],
  },

  sports: {
    category: "SPORTS",
    date: "JUNE 09, 2026",
    title: "Latest Updates from the World of Sports",
    image: "images/recent-new/Image-polar.png",
    likes: 120,
    comments: 35,
    paragraphs: [
      "The world of sports continues to deliver exciting stories, performances and developments across different competitions.",
      "From major tournaments to individual achievements, fans have plenty to follow throughout the sporting calendar.",
      "Keep visiting Sports News for the latest headlines and updates.",
    ],
  },

  golf: {
    category: "GOLF",
    date: "JUNE 08, 2026",
    title: "Latest Golf News and Updates",
    image: "images/recent-new/Image-goft.png",
    likes: 120,
    comments: 35,
    paragraphs: [
      "Golf fans continue to follow tournaments, player performances and important developments from around the world.",
      "Every competition brings new challenges and opportunities for players to make their mark.",
      "Read more golf updates and sports coverage on Sports News.",
    ],
  },

  cricket: {
    category: "CRICKET",
    date: "JUNE 07, 2026",
    title: "Latest Cricket News and Updates",
    image: "images/recent-new/Image-cricket.png",
    likes: 120,
    comments: 35,
    paragraphs: [
      "Cricket remains one of the most followed sports, with fans keeping a close eye on matches, teams and player performances.",
      "From international fixtures to exciting individual performances, there is always something happening in the cricket world.",
      "Stay updated with the latest cricket news and match coverage on Sports News.",
    ],
  },
};

const params = new URLSearchParams(window.location.search);
const requestedId = params.get("id") || "trending";
const articleId = newsData[requestedId] ? requestedId : "trending";
const article = newsData[articleId];

document.getElementById("article-source").textContent =
  articleId === "trending" ? "TRENDING NEWS" : "RECENT NEWS";

document.title = article.title + " | Sports News";

document.getElementById("article-category").textContent = article.category;
document.getElementById("article-date").textContent = article.date;
document.getElementById("article-title").textContent = article.title;

const articleImage = document.getElementById("article-image");
articleImage.src = article.image;
articleImage.alt = article.title;

document.getElementById("article-body").innerHTML = article.paragraphs
  .map((paragraph) => `<p>${paragraph}</p>`)
  .join("");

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

  const commentItem = document.createElement("div");
  commentItem.className = "comment-item";

  const avatar = document.createElement("div");
  avatar.className = "comment-avatar";
  avatar.textContent = "Y";

  const details = document.createElement("div");
  details.className = "comment-details";

  const name = document.createElement("h5");
  name.textContent = "You";

  const paragraph = document.createElement("p");
  paragraph.textContent = message;

  details.append(name, paragraph);
  commentItem.append(avatar, details);

  commentsList.prepend(commentItem);

  commentCount++;
  commentCountElement.textContent = commentCount;

  commentInput.value = "";
});

document
  .getElementById("newsletter-form")
  .addEventListener("submit", (event) => {
    event.preventDefault();

    alert("Thank you for subscribing!");

    event.target.reset();
  });
