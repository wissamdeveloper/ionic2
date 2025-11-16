import { Injectable } from '@angular/core';
import { AngularFirestore } from '@angular/fire/compat/firestore';
import { Firestore, collectionData, collection, doc, setDoc, deleteDoc, docSnapshots, updateDoc } from '@angular/fire/firestore';
import { Attendances } from '../att-requests/att-requests.page';
import { getDocs, getFirestore, query, where } from 'firebase/firestore';

@Injectable({
    providedIn: 'root'
})
export class doService {

    constructor(private firestore: AngularFirestore,
        private fire: Firestore) { }

    createTask(taskData: any): Promise<any> {
        return this.firestore.collection('tasks').add(taskData);
    }

    createAttendance(taskData: any): Promise<any> {
        return this.firestore.collection('attendances').add(taskData);
    }

    async update(modal): Promise<void> {
        const col = collection(this.fire, 'attendances');
        const q = query(col,
            where('id', '==', modal.id));

        getDocs(q).then((documents) => {
            documents.forEach(document => {
                const docId = document.id;
                const ref = doc(this.fire, `attendances/${docId}`)

                updateDoc(ref, { status: modal.status }).then();
            })
        });
    }

    async getTaskById(taskId: string) {
        // console.log("id", taskId)
        // return this.firestore.collection('tasks').doc(taskId).get().toPromise()
        //     .then(doc => {
        //         console.log("doc", doc)
        //         if (doc.exists) {
        //             console.log("test")
        //             return doc.data(); // Return the task data if the document exists
        //         } else {
        //             throw new Error('Task not found'); // Throw an error if the document doesn't exist
        //         }
        //     })
        //     .catch(error => {
        //         throw error; // Propagate the error
        //     });
        const col = collection(this.fire, 'tasks');
        const q = query(col, where('id', '==', taskId));

        try {
            const querySnapshot = await getDocs(q); // Wait for the query to complete
            let task: any;
            querySnapshot.forEach((doc) => {
                console.log("doc.data()", doc.data())
                task = doc.data();

                // this.employeeNames.push(employee); // Add employee name to the array
            });
            return task;
        } catch (error) {
            console.error('Error fetching employee names:', error);
        }
    }
}
