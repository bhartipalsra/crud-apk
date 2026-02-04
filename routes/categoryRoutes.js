const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const admin = require("../middleware/adminMiddleware");
const ctrl = require("../controllers/categoryController");

router.post("/", auth, admin, ctrl.createCategory);
router.get("/", auth, ctrl.getCategories);
router.put("/:id", auth, admin, ctrl.updateCategory);
router.delete("/:id", auth, admin, ctrl.deleteCategory);

module.exports = router;
