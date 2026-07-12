const { Router } = require("express");
const accessoriesRouter = Router();
const shopController = require("../controllers/shopController");

accessoriesRouter.get("/", shopController.getAccessoriesPage);

accessoriesRouter.get("/new", shopController.getAccessoriesForm);

accessoriesRouter.post("/new", shopController.addNewAccessory);

accessoriesRouter.get("/:accessoryId", shopController.getAccessoryDetails);

module.exports = accessoriesRouter;
