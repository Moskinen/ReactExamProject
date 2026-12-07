import { addDoc, collection } from "firebase/firestore";
import { database } from "../firebase";

export async function createInstance(latitude, longitude){
    try {
        const docRef = await addDoc(collection(database, "Locations"), {
            latitude,
            longitude
        })
        console.log("Waypoint er gemt med ID: ", docRef.id)
        return docRef.id
    } catch (error) {
        console.error("Fejl med at gemme waypoint: ", error)
        throw error
    } 
}