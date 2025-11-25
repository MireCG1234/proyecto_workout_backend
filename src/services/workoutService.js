const Workout = require("../database/utils")
const {v4: uuid} = require("uuid")

const getAllWorkouts = (filterParams) => {
      try{
            const allWorkouts = Workout.getAllWorkouts(filterParams)
            return allWorkouts
      } catch (error) {
            throw error
      }
}

// Pide según el id al utils (y eso ya se trae la info)
const getOneWorkout = (workoutId) => {
      try{
            const oneWorkout = Workout.getOneWorkout(workoutId)
            return oneWorkout
      } catch (error) {
            throw error
      }
}

const createNewWorkout = (newWorkout) => {
      try{
            const workoutToInsert = {
            ...newWorkout, //crea una copia del objeto
            id: uuid(),
            createdAt: new Date().toLocaleString("en-US",{timeZone: "UTC"}),
            updatedAt: new Date().toLocaleString("en-US",{timeZone: "UTC"})
            }
            const createdWorkout = Workout.createNewWorkout(workoutToInsert)
            return createdWorkout
      } catch (error) { 
            throw error
      }
}

const updateOneWorkout = (workoutId, changes) => {
      try{
            const updatedWorkout = Workout.updateOneWorkout(workoutId, changes)
            return updatedWorkout
      } catch (error) {
            throw error
      }      
}


const deleteOneWorkout = (workoutId) => {
      try{
            const deletedWorkout = Workout.deleteOneWorkout(workoutId)
            return deletedWorkout
      } catch (error) {
            throw error
      }      
}

//VERBOS HTTP NUEVOS (SOBRE LOS MIEMBROS):

const getAllMembers = (filterParams) => {
      try{
            const allMembers = Workout.getAllMembers(filterParams)
            return allMembers
      } catch (error) {
            throw error
      }
}

// Pide según el id al utils (y eso ya se trae la info)
const getOneMember = (memberId) => {
      try{
            const oneMember = Workout.getOneMember(memberId)
            return oneMember
      } catch (error) {
            throw error
      }
}

const createNewMember = (newMember) => {
      try{
            const memberToInsert = {
            ...newMember, //crea una copia del objeto
            id: uuid()
            }
            const createdMember = Workout.createNewMember(memberToInsert)
            return createdMember
      } catch (error) { 
            throw error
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