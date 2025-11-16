import { TodoService } from './../services/todo.service';
import { LoginPage } from './../login/login.page';
import { NavController } from '@ionic/angular';
import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';

import { AngularFirestore, AngularFirestoreDocument } from '@angular/fire/compat/firestore';
import { AngularFireAuth } from '@angular/fire/compat/auth';

@Component({
  selector: 'app-signup',
  templateUrl: './signup.page.html',
  styleUrls: ['./signup.page.scss'],
})
export class SignupPage implements OnInit {

  signupForm: FormGroup;


  constructor(
    private navCtrl: NavController,
    private afs: AngularFirestore,
    private auth: AngularFireAuth,
    private dataServices: TodoService
  ) { }

  signUp() {
    if (this.signupForm.invalid) {
      return;
    }

    this.auth.createUserWithEmailAndPassword(this.signupForm.value.email, this.signupForm.value.password).then(res => {
      this.createUserOnFirestore();
      if (this.signupForm.value.membertype === 'Employer') {
        this.navCtrl.navigateForward('tabs/home2');
        // console.log("go");
      } else if (this.signupForm.value.membertype === 'Employee') {
        this.navCtrl.navigateForward('fatabs/home');
      }

    }, err => {
      let msg;
      switch (err.code) { // SWITCH THE CODE RETURNED TO SEE WHAT MESSAGE YOU'LL DISPLAY
        case 'auth/invalid-password':
          msg = 'Password is wrong.';
          break;

        case 'auth/invalid-email':
          msg = 'Email or password is wrong.';
          break;
      }
      alert(msg);
    });


  }

  /**
   * create user on firestore
   */
  async createUserOnFirestore() {
    const user = await this.auth.currentUser;
    const payload = this.signupForm.value;
    payload.uid = user.uid
    delete payload.password;
    if (user) {
      try {
        this.afs.collection('users').doc(user.uid).set(payload);
        this.dataServices.currentUser = payload;
        // console.log('Document written with ID: ', payload);
      } catch (e) {
        console.error('Error adding document: ', e);
      }
    }
    else {
      console.error('No user is authenticated.');
    }

  }
  gotosignin() {
    this.navCtrl.navigateForward('login');
  }



  /*OpenPage(){
    if (this.engineering === 'Admin') {
      this.navCtrl.navigateForward('login');
      console.log("ggooo")
    } else if (this.engineering === 'Student') {
      this.navCtrl.navigateForward('home');
    }
  }*/

  ngOnInit() {
    this.signupForm = new FormGroup({
      name: new FormControl(''),
      password: new FormControl(''),
      email: new FormControl(''),
      username: new FormControl(''),
      membertype: new FormControl('')
    });
  }

}
