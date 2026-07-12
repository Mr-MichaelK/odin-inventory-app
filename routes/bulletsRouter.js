const { Router } = require("express");
const bulletsRouter = Router();
const shopController = require("../controllers/shopController");

bulletsRouter.get("/", shopController.getBulletsPage);

bulletsRouter.get("/new", shopController.getBulletForm);

bulletsRouter.post("/new", shopController.addNewBullet);

bulletsRouter.get("/:bulletId", shopController.getBulletDetails);

module.exports = bulletsRouter;
