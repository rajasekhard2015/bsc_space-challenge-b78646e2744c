const express = require("express");
const router = express.Router();
const studentController = require("./students-controller");

router.get("", studentController.handleGetAllStudents);
router.post("", studentController.handleAddStudent);
router.get("/:id", studentController.handleGetStudentDetail);
router.post("/:id/status", studentController.handleStudentStatus);
router.put("/:id", studentController.handleUpdateStudent);

// TODO: filename is wrong
// TODO: delete route is missing
// router.delete("/:id", checkApiAccess, classesController.handleDeleteClass);

module.exports = { studentsRoutes: router };
