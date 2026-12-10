//Club Ranking Row Click Functionality
document.querySelectorAll(".clickable-club-row").forEach((row) => {
  row.addEventListener("click", (event) => {
    if (event.target instanceof Element && event.target.closest("a")) {
      return;
    }

    const club = row.dataset.club;
    window.location.href = `clubs-detail.html?club=${club}`;
  });
});
