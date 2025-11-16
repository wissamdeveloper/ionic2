import { Injectable } from '@angular/core';
import { Firestore, collectionData, docData, where, query, orderBy } from '@angular/fire/firestore';
import { addDoc, collection, deleteDoc, doc, updateDoc } from 'firebase/firestore';
import { Observable } from 'rxjs';
import { Conversation } from '../models/conversation.interfaces';
import { Course } from '../models/courses.interface';
import { Request } from '../models/request.interfaces';
import { User } from '../models/user.interface';




@Injectable({
  providedIn: 'root'
})
export class TodoService {

  currentUser: any;

  constructor(
    private firestore: Firestore,

  ) { }

  getUser(id): Observable<User>{
    const userDocRef = doc(this.firestore, `users/${id}`);
    return docData(userDocRef, { idField: 'id' }) as Observable<User>;
  }

  //** get all courses */
  getCourses(): Observable<Course[]>{
    const coursesRef = collection(this.firestore, 'course');
    return collectionData(coursesRef, { idField: 'id' }) as Observable<Course[]>;
  }

  //** get course */
  getCourseById(id): Observable<Course>{
    const coursesDocRef = doc(this.firestore, `course/${id}`);
    return docData(coursesDocRef, { idField: 'id' }) as Observable<Course>;
  }

  //** add course */
  addCourse(course: Course) {
    const courseRef = collection(this.firestore, `course`);
    return addDoc(courseRef, course) ;
  }

  //** delete course only change the status */
  deleteCourse(id) {
    const courseDocRef = doc(this.firestore,  `course/${id}`);
    return updateDoc(courseDocRef, {status: 'to remove' }) ;

    // return deleteDoc(courseDocRef) ;
  }

  //** update course */
  updateCourse(course: Course) {
    const courseDocRef = doc(this.firestore, `course/${course.id}`);
    return updateDoc(courseDocRef, {name: course.name, semester: course.semester, code: course.code, status: course.status }) ;
  }

  //** get conversation */
  getConversation(id): Observable<Conversation>{
    const converDocRef = doc(this.firestore, `conversation/${id}`);
    return docData(converDocRef, { idField: 'id' }) as Observable<Conversation>;
  }

  //** get all conversations */
  getConversations(): Observable<Conversation[]>{
    const converRef = collection(this.firestore, 'conversation');
    return collectionData(converRef, { idField: 'idFire' }) as Observable<Conversation[]>;
  }

  //** new conversation */
  newConversation(conversation: Conversation) {
    const conveRef = collection(this.firestore, `conversation`);
    return addDoc(conveRef, conversation) ;
  }

  //** update convertion */
  updateConvertion(convertion: Conversation) {
    const converDocRef = doc(this.firestore, `conversation/${convertion.idFire}`);
    return updateDoc(converDocRef, {user2: convertion.user2, user2Id: convertion.user2Id, messages: convertion.messages }) ;
  }

  //** delete convertion */
  deleteConvertion(id) {
    const converDocRef = doc(this.firestore,  `conversation/${id}`);
    return deleteDoc(converDocRef) ;
  }

  //** get all request */
  getRequests(): Observable<Request[]>{
    const requestRef = collection(this.firestore, 'request');
    return collectionData(requestRef, { idField: 'id' }) as Observable<Request[]>;
  }

  //** add request */
  addRequest(course: Request) {
    const requestRef = collection(this.firestore, `request`);
    return addDoc(requestRef, course) ;
  }

  //** update request */
  updateRequest(id, status) {
    const requestDocRef = doc(this.firestore,  `request/${id}`);
    return updateDoc(requestDocRef, {status }) ;

  }
}
