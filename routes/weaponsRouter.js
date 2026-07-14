const { Router } = require("express");
const weaponsRouter = Router();
const weaponsController = require("../controllers/weaponsController");
const { checkAdminPassword } = require("../middleware/auth");

weaponsRouter.get("/", weaponsController.getWeaponsPage);

weaponsRouter.get("/add", weaponsController.getWeaponsForm);

weaponsRouter.get("/:weaponId", weaponsController.getWeaponDetails);

weaponsRouter.get("/edit/:weaponId", weaponsController.getEditWeaponsForm);

weaponsRouter.post("/add", checkAdminPassword, weaponsController.addNewWeapon);

weaponsRouter.post(
  "/edit/:weaponId",
  checkAdminPassword,
  weaponsController.editWeapon,
);

weaponsRouter.post(
  "/delete/:weaponId",
  checkAdminPassword,
  weaponsController.deleteWeapon,
);

module.exports = weaponsRouter;
