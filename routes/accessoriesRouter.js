const { Router } = require("express");
const accessoriesRouter = Router();
const accessoriesController = require("../controllers/accessoriesController");
const { checkAdminPassword } = require("../middleware/auth");

accessoriesRouter.get("/", accessoriesController.getAccessoriesPage);

accessoriesRouter.get("/add", accessoriesController.getAccessoriesForm);

accessoriesRouter.get(
  "/:accessoryId",
  accessoriesController.getAccessoryDetails,
);

accessoriesRouter.get(
  "/edit/:accessoryId",
  accessoriesController.getEditAccessoriesForm,
);

accessoriesRouter.post(
  "/add",
  checkAdminPassword,
  accessoriesController.addNewAccessory,
);

accessoriesRouter.post(
  "/edit/:accessoryId",
  checkAdminPassword,
  accessoriesController.editAccessory,
);

accessoriesRouter.post(
  "/delete/:accessoryId",
  checkAdminPassword,
  accessoriesController.deleteAccessory,
);

module.exports = accessoriesRouter;
