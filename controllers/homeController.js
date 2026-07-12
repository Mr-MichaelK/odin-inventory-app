function getHomePage(req, res) {
  res.render("home", { title: "Landing Page" });
}

module.exports = {
  getHomePage,
};
