const { Router } = require("express");
const shopRouter = Router();
const weaponsRouter = require("./weaponsRouter");
const bulletsRouter = require("./bulletsRouter");
const accessoriesRouter = require("./accessoriesRouter");
const shopController = require("../controllers/shopController");

shopRouter.get("/", shopController.getHomePage);

shopRouter.use("/weapons", weaponsRouter);

shopRouter.use("/bullets", bulletsRouter);

shopRouter.use("/accessories", accessoriesRouter);

module.exports = shopRouter;
