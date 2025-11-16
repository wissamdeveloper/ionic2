import { TodoService } from './../services/todo.service';
import { Component, OnInit } from '@angular/core';
import { AngularFireAuth } from '@angular/fire/compat/auth';
import { AngularFirestore } from '@angular/fire/compat/firestore';
import { NavController } from '@ionic/angular';


@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
})
export class LoginPage implements OnInit {

  email: any;
  password: any;

  constructor(
    private navCtrl: NavController,
    private auth: AngularFireAuth,
    private afs: AngularFirestore,
    private dataServices: TodoService
  ) { }

  signIn() {
    this.auth.signInWithEmailAndPassword(this.email, this.password).then(res => {

      this.afs.collection('users', ref => ref.where('email', '==', this.email)).valueChanges().subscribe(async (user: any) => {
        // console.log('user', user);
        this.dataServices.currentUser = user[0];
        if (user[0].membertype === 'Employer') {
          this.navCtrl.navigateForward('tabs/home2');
        } else if (user[0].membertype === 'Employee') {
          this.navCtrl.navigateForward('fatabs/home');
        }
      });
    }, err => {
      let msg;
      switch (err.code) { // SWITCH THE CODE RETURNED TO SEE WHAT MESSAGE YOU'LL DISPLAY
        case 'auth/wrong-password':
          msg = 'Email or Password is wrong.';
          break;

        case 'auth/user-not-found':
          msg = 'User not found.';
          break;

        case 'auth/invalid-email':
          msg = 'Email or Password is wrong.';
          break;
      }
      alert(msg);
    });
  }

  async ngOnInit() {
  }

  gotosignup() {
    this.navCtrl.navigateForward('signup');
  }

}
