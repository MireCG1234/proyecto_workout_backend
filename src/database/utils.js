const DB = require("./db.json")
const fs = require("fs")


const getAllWorkouts = (filterParams) => {
  try {
    let workouts = DB.workouts

    const { mode, limit, fecha } = filterParams;

    if (mode) {
      workouts = workouts.filter(workout =>
        workout.mode.toLowerCase().includes(mode.toLowerCase())
      )
    }

    if (limit) {
      workouts = workouts.slice(0, limit)
    }

    if (fecha) {
      workouts = workouts.sort((a, b) => {
        const dateA = new Date(a.createdAt).getTime();
        const dateB = new Date(b.createdAt).getTime();
        if (fecha.toLowerCase() === "asc") {
          return dateA - dateB;
        } else if (fecha.toLowerCase() === "desc") {
          return dateB - dateA;
        }
      });
    }

    return workouts;

  } catch (error) {
    throw { status: 500, message: error }
  }
}


const getOneWorkout = (workoutId) => {
      try{
            const workout = DB.workouts.find((workout) => workout.id === workoutId)
      if (!workout) {
            throw{
                  status: 400,
                  message: `Can't find workout with the id ${workoutId}`
            }
      }
      return workout
      } catch (error) {
           throw { status: error?.status || 500, message:error?.message || error} 
      }
}

const createNewWorkout = (workoutToInsert) => {
      try{
            const workoutExists = DB.workouts.find((workout) => workout.id === workoutToInsert)
      if (workoutExists == null) {
            //No se repite el id : Meter objeto en la BD
            console.log("El objeto se debe de haber insertado en la BD")
            DB.members.push(workoutToInsert) //metemos el objeto en el array de workouts
            saveToDatabase(DB) //Guardamos el objeto en la base de datos
            return workoutToInsert
      } else {
            //Se repite : Devolver un error
            console.log(`El id ${workoutToInsert.id} ya está cogido`)
            return { error: "El ID ya existe" }
      }
      } catch (error) {
            throw { status: error?.status || 500, message:error?.message || error} 
      }
}

const updateOneWorkout = (workoutId, changes) => {
    console.log(changes)
    try{
        const isAlreadyAdded =
        DB.workouts.findIndex((workout) => workout.name === changes.name) > -1;
        if(isAlreadyAdded){
            throw{
                status : 400,
                message: "Workout with the name '${changes.name}' already exists"
            };
        }
        const indexForUpdate = DB.workouts.findIndex((workout) => workout.id === workoutId
    );
    if(indexForUpdate === -1){
        throw{
            status: 400,
            message: "Can't find workout with the id '${workoutId}'",
        };
    }
    const updatedWorkout = {
        ...DB.workouts[indexForUpdate],
        ...changes,
        updatedAt: new Date().toLocaleString("en-US", {timeZone: "UTC"}),
    };
    DB.workouts[indexForUpdate] = updatedWorkout;
    saveToDatabase(DB);
    return updatedWorkout;
    } catch (error) {
        throw {status: error?.status || 500, message: error?.message || error};
    }
};

const deleteOneWorkout = (workoutId) => {
      try{
            const workoutToDelete = getOneWorkout(workoutId)
            if (workoutToDelete != null) {
                  const indexToDelete = DB.workouts.indexOf(workoutToDelete);
                  DB.workouts.splice(indexToDelete, 1)
                  saveToDatabase(DB)
                  return DB.workouts
            } else {
                  return { error: "El ID no existe existe" }
            }     
      } catch (error){
            throw { status: error?.status || 500, message:error?.message || error}
      }
}

//método para guardar en base de datos
const saveToDatabase = (DB) => {
      fs.writeFileSync("./src/database/db.json", JSON.stringify(DB, null, 2), {
            encoding: "utf8"
      })
}


//LÓGICA NUEVA (NUEVOS VERBOS HTTP DE LOS MIEMBROS):

const getAllMembers = (filterParams) => {
  try {
    let members = DB.members

    const { name, limit, mayorEdad } = filterParams;

      // Filtro por edad (mayorEdad true = mayores / false = menores) --> NUEVO
      if (mayorEdad) {
      const mayorEdadBool = (mayorEdad === true || mayorEdad === "true"); // Pasamos el true/false del parámetro a boolean

      members = members.filter(member => { // Filtramos por edad
      const [day, month, year] = member.dateOfBirth.split("/").map(Number);
      const anioCumple = new Date(year, month - 1, day);
      const hoy = new Date();

      let age = hoy.getFullYear() - anioCumple.getFullYear();

      const cumpleHaPasado =
            hoy.getMonth() > anioCumple.getMonth() ||
            (hoy.getMonth() === anioCumple.getMonth() &&
            hoy.getDate() >= anioCumple.getDate());

      if (!cumpleHaPasado) age--;

      return mayorEdadBool ? age >= 18 : age < 18;
      });
      }

      //Filtro por nombre (hecho de clase)
      if (name) {
            members = members.filter(member =>
            member.name.toLowerCase().includes(name.toLowerCase())
            )
      }

      //Filtro por límite (hecho de clase)
      if (limit) {
            members = members.slice(0, limit)
      }

   return members;

  } catch (error) {
    throw { status: 500, message: error }
  }
}



const getOneMember = (memberId) => {
      try{
            const member = DB.members.find((member) => member.id === memberId)
      if (!member) {
            throw{
                  status: 400,
                  message: `Can't find member with the id ${memberId}`
            }
      }
      return member
      } catch (error) {
           throw { status: error?.status || 500, message:error?.message || error} 
      }
}

const createNewMember = (memberToInsert) => {
      try{
            const memberExists = DB.members.find((member) => member.id === memberToInsert)
      if (memberExists == null) {
            //No se repite el id : Meter objeto en la BD
            console.log("El objeto se debe de haber insertado en la BD")
            DB.members.push(memberToInsert) //metemos el objeto en el array de workouts
            saveToDatabase(DB) //Guardamos el objeto en la base de datos
            return memberToInsert
      } else {
            //Se repite : Devolver un error
            console.log(`El id ${memberToInsert.id} ya está cogido`)
            return { error: "El ID ya existe" }
      }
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