const { Router } = require("express");
const weaponsRouter = Router();
const weaponsController = require("../controllers/weaponsController");

weaponsRouter.get("/", weaponsController.getWeaponsPage);

weaponsRouter.get("/add", weaponsController.getWeaponsForm);

weaponsRouter.post("/add", weaponsController.addNewWeapon);

weaponsRouter.get("/:weaponId", weaponsController.getWeaponDetails);

weaponsRouter.get("/edit/:weaponId", weaponsController.getEditWeaponsForm);

weaponsRouter.post("/edit/:weaponId", weaponsController.editWeapon);

weaponsRouter.post("/delete/:weaponId", weaponsController.deleteWeapon);

module.exports = weaponsRouter;
