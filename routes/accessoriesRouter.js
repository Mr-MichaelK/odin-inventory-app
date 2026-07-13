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

module.exports = accessoriesRouter;
