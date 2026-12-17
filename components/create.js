import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { database } from "../firebase";

export async function saveRoute(waypoints){
    const docRef = await addDoc(collection(database, "Routes"), {
        name: new Date().toLocaleString(),
        createdAt: serverTimestamp(),
        waypoints,
    });
    return docRef.id;
}