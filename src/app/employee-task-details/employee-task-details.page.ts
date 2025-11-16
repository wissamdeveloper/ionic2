import { Component, OnInit } from '@angular/core';
import { NavController, ToastController } from '@ionic/angular';
import { TodoService } from '../services/todo.service';
import { AngularFireAuth } from '@angular/fire/compat/auth';
import { ActivatedRoute } from '@angular/router';
import { doService } from '../services/do.service';
import { collection, doc, getDocs, query, updateDoc, where } from 'firebase/firestore';
import { Firestore } from '@angular/fire/firestore';

@Component({
  selector: 'app-task-details',
  templateUrl: './employee-task-details.page.html',
  styleUrls: ['./employee-task-details.page.scss'],
})
export class EmployeeTaskDetailsPage implements OnInit {

  taskId: string;
  tasks: any[] = [];
  employeeNames: any[] = [];


  constructor(
    private navCtrl: NavController,
    private doservice: doService,
    private dataServices: TodoService,
    private authService: AngularFireAuth,
    private route: ActivatedRoute,
    private fire: Firestore,
    private toastController: ToastController,
  ) { }

  ngOnInit() {
    this.taskId = this.route.snapshot.paramMap.get('id');
    console.log('this.taskId', this.taskId);
    this.getEmployeeNames();
    this.fetchTaskDetails();
  }

  async fetchTaskDetails() {
    try {
      // Assuming you have a method in TodoService to fetch task details by ID
      let task = await this.doservice.getTaskById(this.taskId);
      this.tasks.push(task);
      console.log("this.task", this.tasks)
    } catch (error) {
      console.error('Error fetching task details:', error);
    }
  }

  async updateTask() {
    try {
      const col = collection(this.fire, 'tasks');
      const q = query(col,
        where('id', '==', this.taskId));

      getDocs(q).then((documents) => {
        documents.forEach(document => {
          const docId = document.id;
          const ref = doc(this.fire, `tasks/${docId}`)
          console.log("document", document)

          updateDoc(ref, this.tasks[0]).then(() => {
            console.log('Task updated successfully');
          }).catch(error => {
            console.error('Error updating task:', error);
          });
        })
      });
      const toast = await this.toastController.create({
        message: 'Task updated successfully',
        duration: 2000,
        position: 'bottom'
      });
      toast.present();
      this.navCtrl.navigateForward(`/fatabs/home`);
    } catch (e) {
      const toast = await this.toastController.create({
        message: 'Failed to updated task',
        duration: 2000,
        position: 'bottom'
      });
    }

  }

  async getEmployeeNames() {
    const col = collection(this.fire, 'users');
    const q = query(col, where('membertype', '==', 'Employee'));

    try {
      const querySnapshot = await getDocs(q); // Wait for the query to complete
      querySnapshot.forEach((doc) => {
        const employee = doc.data().name;
        this.employeeNames.push(employee); // Add employee name to the array
      });
    } catch (error) {
      console.error('Error fetching employee names:', error);
    }
  }

  async logout() {
    this.dataServices.currentUser = null;
    await this.authService.signOut();
    await this.navCtrl.navigateRoot('login');
    await document.location.reload();
  }

}
