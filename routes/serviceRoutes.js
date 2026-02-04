const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const admin = require("../middleware/adminMiddleware");
const controller = require("../controllers/serviceController");

router.post("/", auth, admin, controller.createService);
router.get("/", auth, controller.getServices);
router.put("/:id", auth, admin, controller.updateService);
router.delete("/:id", auth, admin, controller.deleteService);

module.exports = router;
