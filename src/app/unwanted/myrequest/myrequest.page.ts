import { getAuth } from '@angular/fire/auth';
import { NavigationExtras, Router } from '@angular/router';
import { NavController } from '@ionic/angular';
import { TodoService } from './../services/todo.service';
import { Component, OnInit } from '@angular/core';
import { Course } from '../models/courses.interface';

@Component({
  selector: 'app-myrequest',
  templateUrl: './myrequest.page.html',
  styleUrls: ['./myrequest.page.scss'],
})
export class MyrequestPage implements OnInit {
  uidUser = getAuth().currentUser.uid;

  requests = [];
  subtitle = {
    pending: 'Subject to add',
    'to remove': 'Subject to remove',
    approve: 'Subject Added',
    remove: 'Subject removed',
    reject: 'Subject was not approved to add',
    'not remove': 'Subject was not approved to delete',
    'to change': 'Departament to change',
    changed: 'Departament changed',
    'not change': 'Departament not approved to change'
  };

  constructor(
    private navctrl: NavController,
    private router: Router,
    private dataService: TodoService
  ) { }

  ionViewWillLeave() {
    this.requests = [];
  }

  ionViewWillEnter() {
    const listCoursesByCollege = [];
    this.dataService.getCourses().subscribe(res => {
      res.forEach(course => {
        if (course.createdBy === this.dataService.currentUser.academicId) {
          listCoursesByCollege.push(course);
        }
      });
      this.requests = listCoursesByCollege;
      // add request
      const listRequest = [];
      this.dataService.getRequests().subscribe(resp => {
        resp.forEach(request => {
          console.log(resp);
          if (request.createdBy === this.uidUser) {
            this.requests.push(request);
          }
        });
        // this.requests.concat(listRequest);
      });
    });



    // console.log('request: ', this.requests);

  }

  ngOnInit() {
  }

  openChat(conversationId) {
    const navigationExtras: NavigationExtras = {
      state: {
        conversationId
      }
    };
    this.router.navigateByUrl('/message', navigationExtras);
  }

}
