const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const admin = require("../middleware/adminMiddleware");
const controller = require("../controllers/subCategoryController");

router.post("create", auth, admin, controller.createSubCategory);
router.get("list", auth, controller.getSubCategories);
router.put("update/:id", auth, admin, controller.updateSubCategory);
router.delete("delete/:id", auth, admin, controller.deleteSubCategory);

module.exports = router;
