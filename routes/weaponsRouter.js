const { Router } = require("express");
const weaponsRouter = Router();
const weaponsController = require("../controllers/weaponsController");

weaponsRouter.get("/", weaponsController.getWeaponsPage);

weaponsRouter.get("/new", weaponsController.getWeaponsForm);

weaponsRouter.post("/new", weaponsController.addNewWeapon);

weaponsRouter.get("/:weaponId", weaponsController.getWeaponDetails);

module.exports = weaponsRouter;
