import { NavController } from '@ionic/angular';
import { TodoService } from './../services/todo.service';
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-modifyrequests',
  templateUrl: './modifyrequests.page.html',
  styleUrls: ['./modifyrequests.page.scss'],
})
export class ModifyrequestsPage implements OnInit {

  requests = [];
  subtitle = {
    pending: 'Departament to Change',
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
    this.dataService.getRequests().subscribe(res => {
      res.forEach(request => {
        if (request.collage === this.dataService.currentUser.collage && request.department === this.dataService.currentUser.department &&
          (request.status === 'to change' )) {
          listrequests.push(request);
        }
      });
      this.requests = listrequests;
    });
  }

  ngOnInit() {
  }

  updateRequest(request, approve: boolean) {
    if(request.status === 'to change'){request.status = approve ? 'changed' : 'not change';};
    this.dataService.updateRequest(request.id, request.status);
    this.navctrl.pop();

  }

}
