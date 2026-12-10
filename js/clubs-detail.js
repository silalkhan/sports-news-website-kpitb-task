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
  },
};

// --------------------------------------------------
// HONOURS DATA
// --------------------------------------------------

const clubHonoursData = {
  "manchester-city": [
    {
      title: "Premier League",
      wins: "10 English top-flight league titles",
      years:
        "1936/37, 1967/68, 2011/12, 2013/14, 2017/18, 2018/19, 2020/21, 2021/22, 2022/23, 2023/24.",
      text: "Manchester City have won ten English top-flight league championships, including the modern Premier League era. The 2011/12 title was secured through a dramatic final-day finish, while the 2022/23 campaign formed part of the club's historic Treble. City then completed four consecutive Premier League titles in 2023/24.",
      url: "https://www.mancity.com/club/honours/team",
    },
    {
      title: "FA Cup",
      wins: "8 FA Cup titles",
      years:
        "1903/04, 1933/34, 1955/56, 1968/69, 2010/11, 2018/19, 2022/23 and 2025/26.",
      text: "City's first FA Cup success came in 1904. Their 2011 victory over Stoke City ended a long wait for a major trophy, while the 2019 final produced a 6–0 win over Watford. In 2023, City beat Manchester United in the first all-Manchester FA Cup final.",
      url: "https://www.mancity.com/club/honours/team",
    },
    {
      title: "League Cup",
      wins: "9 League Cup titles",
      years:
        "1969/70, 1975/76, 2013/14, 2015/16, 2017/18, 2018/19, 2019/20, 2020/21 and 2025/26.",
      text: "Manchester City have enjoyed sustained success in the League Cup, especially during the modern era. Their four consecutive wins from 2018 to 2021 demonstrated their domestic consistency. The club's official honours record lists further success in 2025/26.",
      url: "https://www.mancity.com/club/honours/team",
    },
    {
      title: "UEFA Champions League",
      wins: "1 Champions League title",
      years: "2022/23.",
      text: "Manchester City won their first UEFA Champions League in 2023 after defeating Inter Milan 1–0 in the final in Istanbul. Rodri scored the decisive goal. The victory completed a historic European and domestic Treble for the club.",
      url: "https://www.uefa.com/uefachampionsleague/",
    },
    {
      title: "UEFA Europa League",
      wins: "Not yet won",
      years: "Manchester City have not won the UEFA Cup or UEFA Europa League.",
      text: "Manchester City have not lifted the UEFA Europa League trophy. Their European history includes success in the 1969/70 European Cup Winners' Cup and later Champions League success, but no UEFA Cup or Europa League title is recorded.",
      url: "https://www.mancity.com/club/honours/team",
    },
  ],

  arsenal: [
    {
      title: "Premier League",
      wins: "13 English top-flight league titles",
      years:
        "1930/31, 1932/33, 1933/34, 1934/35, 1937/38, 1947/48, 1952/53, 1970/71, 1988/89, 1990/91, 1997/98, 2001/02 and 2003/04.",
      text: "Arsenal have won thirteen English league championships. Their 2003/04 Premier League campaign is especially famous because the team completed the season unbeaten, earning the nickname The Invincibles. The 1988/89 title was also memorable, secured through a dramatic final match against Liverpool.",
      url: "https://www.arsenal.com/history",
    },
    {
      title: "FA Cup",
      wins: "14 FA Cup titles",
      years:
        "1929/30, 1935/36, 1949/50, 1970/71, 1978/79, 1992/93, 1997/98, 2001/02, 2002/03, 2004/05, 2013/14, 2014/15, 2016/17 and 2019/20.",
      text: "Arsenal are the record men's FA Cup winners with fourteen titles. Their 2014 victory over Hull City came after recovering from an early two-goal deficit, while the 2020 final saw Arsenal defeat Chelsea 2–1 with two goals from Pierre-Emerick Aubameyang.",
      url: "https://www.arsenal.com/history",
    },
    {
      title: "League Cup",
      wins: "2 League Cup titles",
      years: "1986/87 and 1992/93.",
      text: "Arsenal have won the League Cup twice. Their first success came in 1987 against Liverpool. In 1993, they defeated Sheffield Wednesday in the final replay to complete a domestic cup double in the same season.",
      url: "https://www.arsenal.com/history",
    },
    {
      title: "UEFA Champions League",
      wins: "Not yet won — runners-up once",
      years: "Runners-up: 2005/06.",
      text: "Arsenal have not won the UEFA Champions League. Their best result came in 2006 when they reached the final in Paris. Despite taking the lead through Sol Campbell, Arsenal lost 2–1 to Barcelona.",
      url: "https://www.arsenal.com/history",
    },
    {
      title: "UEFA Europa League",
      wins: "Not yet won — runners-up twice",
      years: "Runners-up: 1999/2000 UEFA Cup and 2018/19 Europa League.",
      text: "Arsenal have not won the UEFA Cup or Europa League. They reached the 2000 UEFA Cup final but lost to Galatasaray on penalties. In 2019, they returned to the Europa League final and were defeated 4–1 by Chelsea.",
      url: "https://www.arsenal.com/history",
    },
  ],

  chelsea: [
    {
      title: "Premier League",
      wins: "6 English top-flight league titles",
      years: "1954/55, 2004/05, 2005/06, 2009/10, 2014/15 and 2016/17.",
      text: "Chelsea have won six English top-flight league championships. Their first came in 1955. The club's modern period of league success began in 2005, when José Mourinho's side secured the Premier League with a strong defensive record. Their 2016/17 title was won under Antonio Conte.",
      url: "https://www.chelseafc.com/en/history",
    },
    {
      title: "FA Cup",
      wins: "8 FA Cup titles",
      years:
        "1969/70, 1996/97, 1999/2000, 2006/07, 2008/09, 2009/10, 2011/12 and 2017/18.",
      text: "Chelsea have won the FA Cup eight times. Their 1970 triumph required a replay against Leeds United, while the 2012 final was won against Liverpool. In 2018, Eden Hazard's penalty secured a 1–0 victory over Manchester United.",
      url: "https://www.chelseafc.com/en/history",
    },
    {
      title: "League Cup",
      wins: "5 League Cup titles",
      years: "1964/65, 1997/98, 2004/05, 2006/07 and 2014/15.",
      text: "Chelsea have won the League Cup five times. Their 2005 victory came against Liverpool after extra time, while the 2015 final saw Chelsea defeat Tottenham Hotspur 2–0 at Wembley.",
      url: "https://www.chelseafc.com/en/history",
    },
    {
      title: "UEFA Champions League",
      wins: "2 Champions League titles",
      years: "2011/12 and 2020/21.",
      text: "Chelsea won their first Champions League in 2012 after defeating Bayern Munich in a penalty shoot-out in Munich. Their second title arrived in 2021, when Kai Havertz scored the only goal in a 1–0 victory over Manchester City in Porto.",
      url: "https://www.uefa.com/uefachampionsleague/",
    },
    {
      title: "UEFA Europa League",
      wins: "2 UEFA Europa League titles",
      years: "2012/13 and 2018/19.",
      text: "Chelsea won the Europa League in 2013 by defeating Benfica 2–1 in the final. They lifted the trophy again in 2019 after beating Arsenal 4–1 in Baku, with Eden Hazard playing a major role in the final.",
      url: "https://www.uefa.com/uefaeuropaleague/",
    },
  ],

  liverpool: [
    {
      title: "Premier League",
      wins: "20 English top-flight league titles",
      years:
        "1900/01, 1905/06, 1921/22, 1922/23, 1946/47, 1963/64, 1965/66, 1972/73, 1975/76, 1976/77, 1978/79, 1979/80, 1981/82, 1982/83, 1983/84, 1985/86, 1987/88, 1989/90, 2019/20 and 2024/25.",
      text: "Liverpool have won twenty English top-flight league titles. Their first Premier League-era title came in 2019/20, ending a thirty-year wait for a top-flight championship. The club won its twentieth league title in 2024/25.",
      url: "https://www.liverpoolfc.com/history/honours",
    },
    {
      title: "FA Cup",
      wins: "8 FA Cup titles",
      years:
        "1964/65, 1973/74, 1985/86, 1988/89, 1991/92, 2000/01, 2005/06 and 2021/22.",
      text: "Liverpool have won eight FA Cups. Their first came in 1965 when they defeated Leeds United 2–1. The 2006 final against West Ham became famous for Steven Gerrard's long-range equaliser before Liverpool won on penalties.",
      url: "https://www.liverpoolfc.com/info/honours",
    },
    {
      title: "League Cup",
      wins: "10 League Cup titles",
      years:
        "1980/81, 1981/82, 1982/83, 1983/84, 1994/95, 2000/01, 2002/03, 2011/12, 2021/22 and 2023/24.",
      text: "Liverpool are the record winners of the League Cup with ten titles. Their 2024 final victory over Chelsea was decided in extra time, when Virgil van Dijk scored the winning goal at Wembley.",
      url: "https://www.liverpoolfc.com/info/honours",
    },
    {
      title: "UEFA Champions League",
      wins: "6 European Cup / Champions League titles",
      years: "1976/77, 1977/78, 1980/81, 1983/84, 2004/05 and 2018/19.",
      text: "Liverpool have won Europe's premier club competition six times. The 2005 final in Istanbul is remembered for Liverpool's comeback from three goals down against AC Milan before winning on penalties. In 2019, Liverpool defeated Tottenham 2–0 in Madrid.",
      url: "https://www.liverpoolfc.com/history/honours",
    },
    {
      title: "UEFA Europa League",
      wins: "3 UEFA Cup titles",
      years: "1972/73, 1975/76 and 2000/01.",
      text: "Liverpool have won the UEFA Cup, now known as the Europa League, three times. Their 2001 final against Alavés ended 5–4 after extra time in a dramatic match. The club's earlier victories came under Bill Shankly and Bob Paisley.",
      url: "https://www.liverpoolfc.com/info/honours",
    },
  ],

  "manchester-united": [
    {
      title: "Premier League",
      wins: "20 English top-flight league titles",
      years:
        "1907/08, 1910/11, 1951/52, 1955/56, 1956/57, 1964/65, 1966/67, 1992/93, 1993/94, 1995/96, 1996/97, 1998/99, 1999/2000, 2000/01, 2002/03, 2006/07, 2007/08, 2008/09, 2010/11 and 2012/13.",
      text: "Manchester United have won twenty English top-flight league championships. Under Sir Alex Ferguson, the club won thirteen Premier League titles. The 1998/99 season was particularly memorable as United completed a historic league, FA Cup and Champions League Treble.",
      url: "https://www.manutd.com/en/club/history/trophy-room",
    },
    {
      title: "FA Cup",
      wins: "13 FA Cup titles",
      years:
        "1908/09, 1947/48, 1962/63, 1976/77, 1982/83, 1984/85, 1989/90, 1993/94, 1995/96, 1998/99, 2003/04, 2015/16 and 2023/24.",
      text: "Manchester United have won the FA Cup thirteen times. Their 1999 final victory formed part of the Treble season. In 2024, United defeated Manchester City 2–1 at Wembley, with goals from Alejandro Garnacho and Kobbie Mainoo.",
      url: "https://www.manutd.com/en/club/history/trophy-room",
    },
    {
      title: "League Cup",
      wins: "6 League Cup titles",
      years: "1991/92, 2005/06, 2008/09, 2009/10, 2016/17 and 2022/23.",
      text: "United have won the League Cup six times. Their 2023 triumph came under Erik ten Hag, with a 2–0 victory over Newcastle United at Wembley. It was the club's first major trophy since 2017.",
      url: "https://www.manutd.com/en/club/history/trophy-room",
    },
    {
      title: "UEFA Champions League",
      wins: "3 European Cup / Champions League titles",
      years: "1967/68, 1998/99 and 2007/08.",
      text: "Manchester United have won Europe's top club competition three times. Their first victory came in 1968, ten years after the Munich air disaster. In 1999, United scored two late goals against Bayern Munich to win the final. Their 2008 title was secured against Chelsea on penalties.",
      url: "https://www.manutd.com/en/club/history/trophy-room",
    },
    {
      title: "UEFA Europa League",
      wins: "1 UEFA Europa League title",
      years: "2016/17.",
      text: "Manchester United won their first Europa League in 2017 by defeating Ajax 2–0 in the final in Stockholm. Paul Pogba and Henrikh Mkhitaryan scored the goals, giving United their first title in the competition.",
      url: "https://www.manutd.com/en/club/history/trophy-room",
    },
  ],

  tottenham: [
    {
      title: "Premier League",
      wins: "2 English top-flight league titles",
      years: "1950/51 and 1960/61.",
      text: "Tottenham Hotspur have won the English top-flight league twice. Their 1960/61 campaign was historic: Spurs won the league and FA Cup in the same season, becoming the first club in the twentieth century to achieve the Double.",
      url: "https://www.tottenhamhotspur.com/the-club/history/club-honours/",
    },
    {
      title: "FA Cup",
      wins: "8 FA Cup titles",
      years:
        "1900/01, 1920/21, 1960/61, 1961/62, 1966/67, 1980/81, 1981/82 and 1990/91.",
      text: "Tottenham have won the FA Cup eight times. Their first triumph in 1901 made them the first non-League club to win the competition. Their 1961 victory formed part of the famous League and FA Cup Double.",
      url: "https://www.tottenhamhotspur.com/the-club/history/club-honours/",
    },
    {
      title: "League Cup",
      wins: "4 League Cup titles",
      years: "1970/71, 1972/73, 1998/99 and 2007/08.",
      text: "Tottenham have won the League Cup four times. Their most recent victory came in 2008, when Jonathan Woodgate scored the winning goal in extra time against Chelsea at Wembley.",
      url: "https://www.tottenhamhotspur.com/the-club/history/club-honours/",
    },
    {
      title: "UEFA Champions League",
      wins: "Not yet won — runners-up once",
      years: "Runners-up: 2018/19.",
      text: "Tottenham have not won the UEFA Champions League. Their best campaign came in 2018/19, when they reached their first Champions League final. They lost 2–0 to Liverpool in Madrid.",
      url: "https://www.uefa.com/uefachampionsleague/",
    },
    {
      title: "UEFA Europa League",
      wins: "3 UEFA Cup / Europa League titles",
      years: "1971/72, 1983/84 and 2024/25.",
      text: "Tottenham have won the UEFA Cup or Europa League three times. They became the first winners of the UEFA Cup in 1972 by defeating Wolverhampton Wanderers over two legs. Their 2025 victory over Manchester United brought another European title to the club.",
      url: "https://www.tottenhamhotspur.com/the-club/history/club-honours/",
    },
  ],
};

// --------------------------------------------------
// SEASON STATISTICS
// --------------------------------------------------

const statDetails = [
  {
    key: "gp",
    label: "Games Played",
    short: "GP",
    description:
      "Total number of league matches played by the club during the selected season.",
  },
  {
    key: "wins",
    label: "Wins",
    short: "W",
    description:
      "Total matches won by the club. A league victory earns three points.",
  },
  {
    key: "draws",
    label: "Draws",
    short: "D",
    description:
      "Matches that ended in a draw. Each draw earns one league point.",
  },
  {
    key: "losses",
    label: "Losses",
    short: "L",
    description: "Total matches lost by the club during the season.",
  },
  {
    key: "goalsFor",
    label: "Goals For",
    short: "GF",
    description:
      "The total number of goals scored by the club in its league matches.",
  },
  {
    key: "goalsAgainst",
    label: "Goals Against",
    short: "GA",
    description: "The total number of goals conceded by the club.",
  },
  {
    key: "goalDifference",
    label: "Goal Difference",
    short: "GD",
    description:
      "Calculated by subtracting goals against from goals for. It can be used as a league-table tie-breaker.",
  },
  {
    key: "points",
    label: "Points",
    short: "PTS",
    description:
      "Total league points earned. A win gives three points, a draw gives one point and a loss gives zero.",
  },
];

// --------------------------------------------------
// HELPER FUNCTION
// --------------------------------------------------

function escapeHTML(value) {
  return String(value ?? "").replace(
    /[&<>"']/g,
    (char) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[char],
  );
}

// --------------------------------------------------
// RENDER SEASON ACCORDION
// --------------------------------------------------

function renderSeasonAccordion(club) {
  const container = document.getElementById("seasonAccordion");

  if (!container) {
    console.error("Season accordion container not found!");
    return;
  }

  container.innerHTML = statDetails
    .map((item, index) => {
      const value = club.stats[item.key];
      const id = `season-${item.key}`;

      return `
        <div class="accordion-item">
          <h3 class="accordion-header" id="heading-${id}">
            <button
              class="accordion-button collapsed"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapse-${id}"
              aria-expanded="false"
              aria-controls="collapse-${id}"
            >
              <span class="accordion-index">
                ${String(index + 1).padStart(2, "0")}
              </span>

              <span class="accordion-label">
                ${escapeHTML(item.label)}
                <small>${escapeHTML(item.short)}</small>
              </span>

              <strong class="accordion-value">
                ${escapeHTML(value)}
              </strong>
            </button>
          </h3>

          <div
            id="collapse-${id}"
            class="accordion-collapse collapse"
            aria-labelledby="heading-${id}"
            data-bs-parent="#seasonAccordion"
          >
            <div class="accordion-body">
              ${escapeHTML(item.description)}
            </div>
          </div>
        </div>
      `;
    })
    .join("");
}

// --------------------------------------------------
// RENDER HONOURS ACCORDION
// --------------------------------------------------

function renderHonoursAccordion(clubSlug) {
  const container = document.getElementById("honoursAccordion");

  if (!container) {
    console.error("Honours accordion container not found!");
    return;
  }

  const honours = clubHonoursData[clubSlug];

  if (!honours || honours.length === 0) {
    container.innerHTML = `
      <p class="text-muted">
        No honours information available for this club.
      </p>
    `;
    return;
  }

  container.innerHTML = honours
    .map((honour, index) => {
      const id = `honour-${clubSlug}-${index + 1}`;

      return `
        <div class="accordion-item">
          <h3 class="accordion-header" id="heading-${id}">
            <button
              class="accordion-button collapsed"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapse-${id}"
              aria-expanded="false"
              aria-controls="collapse-${id}"
            >
              <span class="accordion-index">
                ${String(index + 1).padStart(2, "0")}
              </span>

              <span class="accordion-label">
                ${escapeHTML(honour.title)}
                <small>${escapeHTML(honour.wins)}</small>
              </span>
            </button>
          </h3>

          <div
            id="collapse-${id}"
            class="accordion-collapse collapse"
            aria-labelledby="heading-${id}"
            data-bs-parent="#honoursAccordion"
          >
            <div class="accordion-body honour-body">

              <p>${escapeHTML(honour.text)}</p>

              <div class="honour-record">
                <strong>Winning Seasons / Record</strong>
                <span>${escapeHTML(honour.years)}</span>
              </div>

              <a
                class="honour-reference"
                href="${escapeHTML(honour.url)}"
                target="_blank"
                rel="noopener noreferrer"
              >
                Read Official History ↗
              </a>

            </div>
          </div>
        </div>
      `;
    })
    .join("");
}

// --------------------------------------------------
// DISPLAY SELECTED CLUB
// --------------------------------------------------

function displayClub(club, clubSlug) {
  // Hero information
  document.getElementById("club-name").textContent = club.name;

  document.getElementById("club-location").textContent = club.location;

  document.getElementById("club-founded").textContent =
    `Founded: ${club.founded}`;

  document.getElementById("club-stadium").textContent = club.stadium;

  // Club logo
  const clubLogo = document.getElementById("club-logo");

  clubLogo.src = club.logo;
  clubLogo.alt = `${club.name} logo`;

  // Ranking logo
  const rankingLogo = document.getElementById("ranking-logo");

  rankingLogo.src = club.logo;
  rankingLogo.alt = `${club.name} logo`;

  // Official website
  const websiteLink = document.getElementById("club-website");

  websiteLink.href = club.website;

  // Club introduction
  document.getElementById("club-introduction").textContent = club.introduction;

  // Club information
  document.getElementById("info-founded").textContent = club.founded;

  document.getElementById("info-location").textContent = club.location;

  document.getElementById("info-stadium").textContent = club.stadium;

  // Ranking information
  document.getElementById("ranking-position").textContent = `#${club.rank}`;

  document.getElementById("ranking-club-name").textContent = club.name;

  document.getElementById("ranking-points").textContent = club.stats.points;

  // Render Season Performance accordion
  renderSeasonAccordion(club);

  // Render Honours & Achievements accordion
  renderHonoursAccordion(clubSlug);
}

// --------------------------------------------------
// INVALID CLUB HANDLING
// --------------------------------------------------

function showClubNotFound() {
  const content = document.querySelector(".club-detail-content");

  if (!content) return;

  content.innerHTML = `
    <div class="club-not-found">
      <h2>Club Not Found</h2>

      <p>
        Sorry, the requested club information could not be found.
      </p>

      <a href="clubs.html">
        ← Back to All Clubs
      </a>
    </div>
  `;

  document.getElementById("club-name").textContent = "Club Not Found";
}

// --------------------------------------------------
// INITIALIZE PAGE
// --------------------------------------------------

document.addEventListener("DOMContentLoaded", () => {
  const urlParams = new URLSearchParams(window.location.search);

  const clubSlug = urlParams.get("club") || "manchester-city";

  const selectedClub = clubsData[clubSlug];

  if (selectedClub) {
    displayClub(selectedClub, clubSlug);
  } else {
    showClubNotFound();
  }
});
