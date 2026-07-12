const { Router } = require("express");
const accessoriesRouter = Router();
const accessoriesController = require("../controllers/accessoriesController");

accessoriesRouter.get("/", accessoriesController.getAccessoriesPage);

accessoriesRouter.get("/new", accessoriesController.getAccessoriesForm);

accessoriesRouter.post("/new", accessoriesController.addNewAccessory);

accessoriesRouter.get(
  "/:accessoryId",
  accessoriesController.getAccessoryDetails,
);

module.exports = accessoriesRouter;
