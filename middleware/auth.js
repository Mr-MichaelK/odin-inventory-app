function checkAdminPassword(req, res, next) {
  const { adminPassword } = req.body;

  if (adminPassword === undefined) {
    return res.render("adminAuth", {
      title: "Admin Gatekeeper",
      targetAction: req.originalUrl,
      originalBody: req.body,
      error: null,
    });
  }

  if (adminPassword !== process.env.ADMIN_PASSWORD) {
    return res.render("adminAuth", {
      title: "Admin Gatekeeper",
      targetAction: req.originalUrl,
      originalBody: req.body,
      error: "Access Denied: Invalid Master Password Key.",
    });
  }

  delete req.body.adminPassword;
  next();
}

module.exports = { checkAdminPassword };
