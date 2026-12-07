import { addDoc, collection } from "firebase/firestore";
import { database } from "../firebase";

export async function createInstance(latitude, longitude){
    try {
        const docRef = await addDoc(collection(database, "Locations"), {
            latitude,
            longitude
        })
        console.log("Waypoint is saved with ID: ", docRef.id)
        return docRef.id
    } catch (error) {
        console.error("Error saving waypoint: ", error)
        throw error
    } 
}