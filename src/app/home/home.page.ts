import { TodoService } from './../services/todo.service';
import { Component, OnInit } from '@angular/core';
import { AngularFireAuth } from '@angular/fire/compat/auth';
import { AngularFirestore } from '@angular/fire/compat/firestore';
import { Firestore } from '@angular/fire/firestore';
import { NavController } from '@ionic/angular';
import { collection, doc, getDoc, getDocs, query, where } from 'firebase/firestore';
import { UserData } from '../make-attendance/make-attendance.page';


@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
})
export class HomePage implements OnInit {
  tasks: any[] = [];
  userName = '';

  constructor(
    private navCtrl: NavController,
    private dataServices: TodoService,
    private authService: AngularFireAuth,
    private firestore: AngularFirestore,
    private fire: Firestore
  ) { }

  ngOnInit() {
    this.authService.authState.subscribe(async user => {
      if (user) {
        try {
          const col = collection(this.fire, 'users');
          const q = query(col, where('uid', '==', user.uid));
          const querySnapshot = await getDocs(q);

          await querySnapshot.forEach(async document => {
            const docId = document.id;
            const userDocRef = doc(this.fire, `users/${docId}`);
            const userDocSnapshot = await getDoc(userDocRef);

            if (userDocSnapshot.exists()) {
              const userData = userDocSnapshot.data() as UserData;
              this.userName = userData.name;
              console.log("this.userName", this.userName);

              // Perform the query inside the if block
              const taskQuerySnapshot = await getDocs(
                query(
                  collection(this.fire, 'tasks'),
                  where('employeeName', '==', this.userName)
                )
              );

              this.tasks = [];
              taskQuerySnapshot.forEach(doc => {
                const taskData = doc.data();
                this.tasks.push(taskData);
              });

              console.log("tasks", this.tasks);
              console.log("userName", this.userName);
            } else {
              console.log('No such document!');
            }
          });
        } catch (error) {
          console.error('Error fetching tasks:', error);
        }
      }
    });
  }

  navigateToEmployeeTaskDetails(task: any) {
    this.navCtrl.navigateForward(`/employee-task-details/${task.id}`);
  }




  async logout() {
    this.dataServices.currentUser = null;
    await this.authService.signOut();
    await this.navCtrl.navigateRoot('login');
    await document.location.reload();
  }
}
