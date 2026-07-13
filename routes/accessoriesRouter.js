const { Router } = require("express");
const accessoriesRouter = Router();
const accessoriesController = require("../controllers/accessoriesController");

accessoriesRouter.get("/", accessoriesController.getAccessoriesPage);

accessoriesRouter.get("/add", accessoriesController.getAccessoriesForm);

accessoriesRouter.post("/add", accessoriesController.addNewAccessory);

accessoriesRouter.get(
  "/:accessoryId",
  accessoriesController.getAccessoryDetails,
);

accessoriesRouter.get(
  "/edit/:accessoryId",
  accessoriesController.getEditAccessoriesForm,
);

accessoriesRouter.post(
  "/edit/:accessoryId",
  accessoriesController.editAccessory,
);

accessoriesRouter.post(
  "/delete/:accessoryId",
  accessoriesController.deleteAccessory,
);

module.exports = accessoriesRouter;
