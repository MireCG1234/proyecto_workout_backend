const express = require("express")
const router = express.Router()
const workoutController = require("../../controllers/workoutController")

//cache para hacer que las peticiones sean mas rapidas:
const apicache = require("apicache")
const cache = apicache.middleware;

//router.get("/", cache("1 minutes"), workoutController.getAllWorkouts);

//Métodos añadidos a posteriori sobre los miembros:
//    IMPORTANTE: Se tienen que poner antes estos porque son más específicos,
//    sino pilla los de los workouts y no buscan los members
router.get("/members", workoutController.getAllMembers)
router.get("/members/:memberId", workoutController.getOneMember)
router.post("/member", workoutController.createNewMember)

//Métodos de antes:
router.get("/", workoutController.getAllWorkouts)
router.get("/:workoutId", workoutController.getOneWorkout)
router.post("/", workoutController.createNewWorkout)
router.patch("/:workoutId", workoutController.updateOneWorkout)
router.delete("/:workoutId", workoutController.deleteOneWorkout)

module.exports = router;