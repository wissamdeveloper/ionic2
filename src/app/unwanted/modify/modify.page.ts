import { NavController } from '@ionic/angular';
import { getAuth } from '@angular/fire/auth';
import { AlertsService } from './../services/alerts.service';
import { FormGroup, FormControl } from '@angular/forms';
import { TodoService } from './../services/todo.service';
import { Component, OnInit } from '@angular/core';
import { User } from '../models/user.interface';

@Component({
  selector: 'app-modify',
  templateUrl: './modify.page.html',
  styleUrls: ['./modify.page.scss'],
})
export class ModifyPage implements OnInit {
  uidUser = getAuth().currentUser.uid;

  currentUser: User;
  updateForm: FormGroup;

  constructor(
    private dataServices: TodoService,
    private alert: AlertsService,
    private navCtrl: NavController
  ) { }

  ngOnInit() {
    this.currentUser = this.dataServices.currentUser;

    this.updateForm = new FormGroup({
      new: new FormControl(''),
    });
  }

  async updateDepartament(){
    if (this.updateForm.invalid) {
      return;
    }
    if(this.updateForm.value.new === this.currentUser.department){
      const title = 'Error. it is the same department';
      const subtitle = '';
      const message = 'it is not possible to request the change';
      this.alert.presentAlert(title,subtitle,message);
      return;
    }
    // generate ID conversation
    const conversationId = Math.random().toString(16).slice(2);

    const newRequest = {
      name: this.currentUser.department + ' to ' + this.updateForm.value.new ,
      status: 'to change',
      createdBy: this.uidUser,
      collage: this.currentUser.collage,
      department: this.currentUser.department,
      student: this.currentUser.name,
      conversationId: 'C' + conversationId.toString()
    };

    const newConversation = this.dataServices.newConversation({
      idFire: '',
      id: 'C' + conversationId.toString(),
      name: 'Request to change departament (' + this.updateForm.value.new + ')',
      user1:  this.currentUser.name,
      user1Id:  this.uidUser,
      user2: '',
      user2Id: '',
      messages:[],
      collage: this.currentUser.collage,
      department: this.currentUser.department
    });



    const response = await this.dataServices.addRequest(newRequest);

    if (response) {
      const title = 'The application has been sent to the faculty';
      const subTitle = '';
      const message = '';
      await this.alert.presentAlert(title, subTitle, message);
      this.navCtrl.pop();
    } else {
      const title = 'Error adding course.';
      const subTitle = '';
      const message = 'The request to add course was not sent';
      await this.alert.presentAlert(title, subTitle, message);
    }
  }

}
