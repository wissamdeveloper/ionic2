import { Component, OnInit } from '@angular/core';
import { NavController } from '@ionic/angular';

import { AngularFireAuth } from '@angular/fire/compat/auth';
import { AngularFirestore } from '@angular/fire/compat/firestore';
import { TodoService } from '../services/todo.service';

@Component({
  selector: 'app-home2',
  templateUrl: './home2.page.html',
  styleUrls: ['./home2.page.scss'],
})
export class Home2Page implements OnInit {

  taskTitle: string;
  employeeName: string;
  taskDescription: string;
  taskStartDate: string;
  taskEndDate: string;
  taskTime: string;
  taskState: number;
  isFormVisible: boolean = false;

  tasks: any[] = [];
  isLoadingTasks: boolean = true;

  constructor(
    private navCtrl: NavController,
    private dataServices: TodoService,
    private authService: AngularFireAuth,
    private firestore: AngularFirestore
  ) {
    const currentDate = new Date();
    currentDate.setHours(currentDate.getHours() + 3);
    this.taskStartDate = currentDate.toISOString().substr(0, 10);
    this.taskTime = currentDate.toISOString().substr(11, 5);
  }

  ngOnInit() {
    this.authService.authState.subscribe(async user => {
      if (user) {
        try {
          const tasksSnapshot = await this.firestore.collection('tasks').get().toPromise();
          this.tasks = tasksSnapshot.docs.map(doc => doc.data());
          this.isLoadingTasks = false;
        } catch (error) {
          console.error('Error fetching tasks:', error);
        }
      }
    });
  }

  toggleForm() {
    this.navCtrl.navigateForward('assigntask');
  }

  navigateToTaskDetails(task: any) {
    this.navCtrl.navigateForward(`/task-details/${task.id}`);
  }

  assigntask() {
    this.navCtrl.navigateForward('assigntask');
  }

  async logout() {
    this.dataServices.currentUser = null;
    await this.authService.signOut();
    await this.navCtrl.navigateRoot('login');
    await document.location.reload();
  }
}
