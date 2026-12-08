const clubsData = {
  "manchester-city": {
    name: "Manchester City",
    introduction: `Manchester City Football Club is a professional football club based in Manchester, England. Founded in 1880 as St. Mark's, the club has grown into one of the most successful teams in English football. Manchester City plays its home matches at the Etihad Stadium and competes in the Premier League. The club is widely recognised for its attacking football, strong squad and domestic and international achievements.`,
    founded: "1880",
    location: "Manchester, England",
    stadium: "Etihad Stadium",
    website: "https://www.mancity.com/",
    logo: "images/club-ranking/manchaster-city.png",
    stats: {
      gp: 38,
      wins: 29,
      draws: 6,
      losses: 3,
      goalsFor: 99,
      goalsAgainst: 26,
      goalDifference: "+73",
      points: 93,
    },
    rank: 1,
    trophies: [
      "Premier League",
      "FA Cup",
      "League Cup",
      "UEFA Champions League",
    ],
  },

  arsenal: {
    name: "Arsenal",
    introduction: `Arsenal Football Club is a professional football club based in Islington, London, England. Founded in 1886, Arsenal is one of the most historic and successful clubs in English football. The club plays its home matches at the Emirates Stadium and competes in the Premier League. Arsenal is known for its attacking style of football and strong footballing history.`,
    founded: "1886",
    location: "Islington, London, England",
    stadium: "Emirates Stadium",
    website: "https://www.arsenal.com/",
    logo: "images/club-ranking/arsenal.png",
    stats: {
      gp: 38,
      wins: 22,
      draws: 3,
      losses: 13,
      goalsFor: 61,
      goalsAgainst: 48,
      goalDifference: "+13",
      points: 69,
    },
    rank: 5,
    trophies: [
      "English First Division / Premier League",
      "FA Cup",
      "League Cup",
      "European Cup Winners' Cup",
    ],
  },

  chelsea: {
    name: "Chelsea",
    introduction: `Chelsea Football Club is a professional football club based in Fulham, London, England. Founded in 1905, Chelsea has established itself as one of the major clubs in English and European football. The club plays its home matches at Stamford Bridge and competes in the Premier League. Chelsea has a history of domestic and international success.`,
    founded: "1905",
    location: "Fulham, London, England",
    stadium: "Stamford Bridge",
    website: "https://www.chelseafc.com/",
    logo: "images/club-ranking/chelesa.png",
    stats: {
      gp: 38,
      wins: 21,
      draws: 11,
      losses: 6,
      goalsFor: 76,
      goalsAgainst: 33,
      goalDifference: "+43",
      points: 74,
    },
    rank: 3,
    trophies: [
      "Premier League",
      "FA Cup",
      "League Cup",
      "UEFA Champions League",
      "UEFA Europa League",
    ],
  },

  liverpool: {
    name: "Liverpool",
    introduction: `Liverpool Football Club is a professional football club based in Liverpool, England. Founded in 1892, Liverpool is one of the most successful and widely recognised clubs in English football. The club plays its home matches at Anfield and competes in the Premier League. Liverpool is known for its passionate supporters and rich footballing history.`,
    founded: "1892",
    location: "Liverpool, England",
    stadium: "Anfield",
    website: "https://www.liverpoolfc.com/",
    logo: "images/club-ranking/liver-pool.png",
    stats: {
      gp: 38,
      wins: 28,
      draws: 8,
      losses: 2,
      goalsFor: 94,
      goalsAgainst: 26,
      goalDifference: "+68",
      points: 92,
    },
    rank: 2,
    trophies: [
      "English First Division / Premier League",
      "FA Cup",
      "League Cup",
      "UEFA Champions League",
      "UEFA Europa League",
    ],
  },

  "manchester-united": {
    name: "Manchester United",
    introduction: `Manchester United Football Club is a professional football club based in Old Trafford, Greater Manchester, England. Founded in 1878 as Newton Heath, the club is one of the most recognised names in world football. Manchester United plays its home matches at Old Trafford and competes in the Premier League. The club has a long history of domestic and international achievements.`,
    founded: "1878",
    location: "Old Trafford, Manchester, England",
    stadium: "Old Trafford",
    website: "https://www.manutd.com/",
    logo: "images/club-ranking/manchester-united.png",
    stats: {
      gp: 38,
      wins: 16,
      draws: 10,
      losses: 12,
      goalsFor: 57,
      goalsAgainst: 57,
      goalDifference: "0",
      points: 58,
    },
    rank: 6,
    trophies: [
      "English First Division / Premier League",
      "FA Cup",
      "League Cup",
      "UEFA Champions League",
      "UEFA Europa League",
    ],
  },

  tottenham: {
    name: "Tottenham Hotspur",
    introduction: `Tottenham Hotspur Football Club is a professional football club based in Tottenham, London, England. Founded in 1882, the club has a long history in English football. Tottenham plays its home matches at Tottenham Hotspur Stadium and competes in the Premier League. The club is recognised for its attacking football and loyal supporters.`,
    founded: "1882",
    location: "Tottenham, London, England",
    stadium: "Tottenham Hotspur Stadium",
    website: "https://www.tottenhamhotspur.com/",
    logo: "images/club-ranking/tottenham.png",
    stats: {
      gp: 38,
      wins: 22,
      draws: 5,
      losses: 11,
      goalsFor: 69,
      goalsAgainst: 40,
      goalDifference: "+29",
      points: 71,
    },
    rank: 4,
    trophies: ["English First Division", "FA Cup", "League Cup", "UEFA Cup"],
  },
};

// Get selected club from URL
const urlParams = new URLSearchParams(window.location.search);
const clubSlug = urlParams.get("club") || "manchester-city";
const selectedClub = clubsData[clubSlug];

// Display selected club data
if (selectedClub) {
  // Hero section
  document.getElementById("club-name").textContent = selectedClub.name;
  document.getElementById("club-location").textContent = selectedClub.location;
  document.getElementById("club-founded").textContent =
    `Founded: ${selectedClub.founded}`;
  document.getElementById("club-stadium").textContent = selectedClub.stadium;

  // Club logos
  document.getElementById("club-logo").src = selectedClub.logo;
  document.getElementById("club-logo").alt = `${selectedClub.name} logo`;

  document.getElementById("ranking-logo").src = selectedClub.logo;
  document.getElementById("ranking-logo").alt = `${selectedClub.name} logo`;

  // Official website
  const websiteLink = document.getElementById("club-website");
  websiteLink.href = selectedClub.website;

  // Introduction section
  document.getElementById("club-introduction").textContent =
    selectedClub.introduction;

  document.getElementById("info-founded").textContent = selectedClub.founded;

  document.getElementById("info-location").textContent = selectedClub.location;

  document.getElementById("info-stadium").textContent = selectedClub.stadium;

  // Statistics section
  document.getElementById("stat-gp").textContent = selectedClub.stats.gp;

  document.getElementById("stat-wins").textContent = selectedClub.stats.wins;

  document.getElementById("stat-draws").textContent = selectedClub.stats.draws;

  document.getElementById("stat-losses").textContent =
    selectedClub.stats.losses;

  document.getElementById("stat-for").textContent = selectedClub.stats.goalsFor;

  document.getElementById("stat-against").textContent =
    selectedClub.stats.goalsAgainst;

  document.getElementById("stat-gd").textContent =
    selectedClub.stats.goalDifference;

  document.getElementById("stat-points").textContent =
    selectedClub.stats.points;

  // Trophies and achievements
  const trophiesContainer = document.getElementById("trophies-container");

  trophiesContainer.innerHTML = "";

  selectedClub.trophies.forEach((trophy, index) => {
    const trophyCard = document.createElement("div");

    trophyCard.className = "trophy-card";

    trophyCard.innerHTML = `
      <span class="trophy-number">0${index + 1}</span>
      <h3>${trophy}</h3>
    `;

    trophiesContainer.appendChild(trophyCard);
  });

  // Ranking section
  document.getElementById("ranking-position").textContent =
    `#${selectedClub.rank}`;

  document.getElementById("ranking-club-name").textContent = selectedClub.name;

  document.getElementById("ranking-points").textContent =
    selectedClub.stats.points;
} else {
  // Invalid club URL
  document.getElementById("club-name").textContent = "Club Not Found";

  document.getElementById("club-introduction").textContent =
    "Sorry, the requested club could not be found.";

  document.getElementById("trophies-container").textContent =
    "No club information available.";
}
