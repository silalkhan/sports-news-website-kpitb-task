//Club Ranking Row Click Functionality
document.querySelectorAll(".clickable-club-row").forEach((row) => {
  row.addEventListener("click", () => {
    const club = row.dataset.club;
    window.location.href = `clubs-detail.html?club=${club}`;
  });
});
