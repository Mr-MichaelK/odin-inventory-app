const { Router } = require("express");
const weaponsRouter = Router();
const shopController = require("../controllers/shopController");

weaponsRouter.get("/", shopController.getWeaponsPage);

weaponsRouter.get("/new", shopController.getWeaponForm);

weaponsRouter.post("/new", shopController.addNewWeapon);

weaponsRouter.get("/:weaponId", shopController.getWeaponDetails);

module.exports = weaponsRouter;
