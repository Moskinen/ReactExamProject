import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { database } from "../firebase";

export async function saveRoute(waypoints, name){
    const docRef = await addDoc(collection(database, "Routes"), {
        name: name?.trim() || new Date().toLocaleString(),
        createdAt: serverTimestamp(),
        waypoints,
    });
    return docRef.id;
}