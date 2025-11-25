const workoutService = require("../services/workoutService")
// Al controlador le llega la ruta de peticion y la gestiona
// También le llegan los datos de los servicios para devolverlos

const getAllWorkouts = (req, res) => {
      const { mode } = req.query;
      const { limit } = req.query;
      try{
            //const allWorkouts = workoutService.getAllWorkouts()
            const allWorkouts = workoutService.getAllWorkouts({mode,limit})
            res.send({status:"OK",data: allWorkouts})
      } catch (error) {
            res
            .status(error?.status || 500)
            .send({
                  status: "FAILED",
                  data:{error:error?.message || error}
            })
      }
}

// Aquí se recoge el parametro del id y se lo pasas al service
const getOneWorkout = (req, res) => {
      const {
            params:{workoutId},
      } = req
      if (!workoutId){
            res
            .status(400)
            .send({
                  status: "FAILED",
                  data:{error:"Parameter ':workoutId' can not be empty"}
            })
      }
      try{
            const workout = workoutService.getOneWorkout(workoutId)
            res.send({status: "OK", data: workout})
      } catch (error) {
            res
            .status(error?.status || 500)
            .send({
                  status: "FAILED",
                  data:{error:error?.message || error}
            }) 
      }
      
}

const createNewWorkout = (req, res) => {
      const {body} = req
      if (
            !body.name ||
            !body.mode ||
            !body.equipment ||
            !body.exercises ||
            !body.trainerTips
      ) {
            res.status(400).send({
                  status: "FAILED",
                  data:{error:"Parameter ':workoutId' can not be empty"}
            })
      }
      const newWorkout = {
            name: body.name,
            mode: body.mode,
            equipment: body.equipment,
            exercises: body.exercises,
            trainerTips: body.trainerTips
      }
      try{
            const createdWorkout = workoutService.createNewWorkout(newWorkout)
            res.status(201).send({status:"OK", data: createdWorkout})
      } catch (error) {
            throw { status: error?.status || 500, message:error?.message || error} 
      }
}


const updateOneWorkout = (req, res) => {
      const {
            body,
            params: {workoutId},
      } = req;
      if(!workoutId){
            res
            .status(400)
            .send({
                  status:"FAILED",
                  data:{error: "Parameter ':workoutId' can not be empty"},
            })
      }
      try{
            const updatedWorkout = workoutService.updateOneWorkout(workoutId, body);
            res.send({status: "OK", data: updatedWorkout})
      } catch (error) {
            res
            .status(error?.status || 500)
            .send({status: "FAILED", data: {error: error?.message || error}})
      }
}

const deleteOneWorkout = (req, res) => {
      const {
            params:{workoutId},
      } = req
      if (!workoutId){
            res.status(400).send({
                  status: "FAILED",
                  data:{error:"Parameter ':workoutId' can not be empty"}
            })
      }
      const workout = workoutService.deleteOneWorkout(workoutId)
      res.send({status: "OK", data: workout})
}

//MÉTODOS HTTP NUEVOS (DE LOS MIEMBROS):
const getAllMembers = (req, res) => {
      console.log("HA ENTRADO - OBTENER MIEMBROS")
      const { name } = req.query;
      const { limit } = req.query;
      const { mayorEdad } = req.query;
      try{
            //const allMembers = workoutService.getAllMembers()
            const allMembers = workoutService.getAllMembers({name,limit,mayorEdad})
            res.send({status:"OK",data: allMembers})
      } catch (error) {
            res
            .status(error?.status || 500)
            .send({
                  status: "FAILED",
                  data:{error:error?.message || error}
            })
      }
}

// Aquí se recoge el parametro del id y se lo pasas al service
const getOneMember = (req, res) => {
      console.log("HA ENTRADO - OBTENER UN MIEMBRO POR ID")
      const {
            params:{memberId},
      } = req
      if (!memberId){
            res
            .status(400)
            .send({
                  status: "FAILED",
                  data:{error:"Parameter ':memberId' can not be empty"}
            })
      }
      try{
            const member = workoutService.getOneMember(memberId)
            res.send({status: "OK", data: member})
      } catch (error) {
            res
            .status(error?.status || 500)
            .send({
                  status: "FAILED",
                  data:{error:error?.message || error}
            }) 
      }
      
}

const createNewMember = (req, res) => {
      console.log("HA ENTRADO - CREAR NUEVO MIEMBRO")
      const {body} = req
      if (
            !body.name ||
            !body.gender ||
            !body.dateOfBirth ||
            !body.email ||
            !body.password
      ) {
            res.status(400).send({
                  status: "FAILED",
                  data:{error:"Parameter ':memberId' can not be empty"}
            })
      }
      const newMember = {
            name: body.name,
            gender: body.gender,
            dateOfBirth: body.dateOfBirth,
            email: body.email,
            password: body.password
      }
      try{
            const createdMember = workoutService.createNewMember(newMember)
            res.status(201).send({status:"OK", data: createdMember})
      } catch (error) {
            throw { status: error?.status || 500, message:error?.message || error} 
      }
}




module.exports = {
      getAllWorkouts,
      getOneWorkout,
      createNewWorkout,
      updateOneWorkout,
      deleteOneWorkout,
      getAllMembers,
      getOneMember,
      createNewMember,
}