import { NavController } from '@ionic/angular';
import { TodoService } from './../services/todo.service';
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-addrequests',
  templateUrl: './addrequests.page.html',
  styleUrls: ['./addrequests.page.scss'],
})
export class AddrequestsPage implements OnInit {

  requests = [];
  subtitle = {
    pending: 'Subject to add',
    'to remove':'Subject to remove',
  };

  constructor(
    private navctrl: NavController,
    private dataService: TodoService
  ) { }

  ionViewWillLeave() {
    this.requests = [];
  }

  ionViewWillEnter() {
    const listrequests = [];
    this.dataService.getCourses().subscribe(res => {
      res.forEach(course => {
        if (course.collage === this.dataService.currentUser.collage && course.department === this.dataService.currentUser.department &&
          (course.status === 'pending' || course.status === 'to remove')) {
          listrequests.push(course);
        }
      });
      this.requests = listrequests;
    });
  }


  ngOnInit() {
  }

  updateCourse(course, approve: boolean) {
    if(course.status === 'pending'){course.status = approve ? 'approve' : 'reject';};
    if(course.status === 'to remove'){course.status = approve ? 'remove' : 'not remove';};
    this.dataService.updateCourse(course);
    this.navctrl.pop();

  }
}
