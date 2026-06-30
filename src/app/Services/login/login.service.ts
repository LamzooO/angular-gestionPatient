import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class LoginService {
  connected = false;
  users = [{email:"admin", password:"a", role:"Admin"},
    {email:"secretaire", password:"s", role:"Secretaire"}];

  isConnected(){
    return this.connected;
  }

  mailConn:string = "";
  VerifCon(mail:any, password:any){
    for (let i = 0; i < this.users.length; i++){
      if (this.users[i].email == mail && this.users[i].password == password){
        this.connected = true;
        this.mailConn = mail;
        return true;
      }
    }
    return false;
  }
  ObtUserByMail(mail: any): any {
    const utilisateur =  this.users.find(user => user.email === mail);
    return utilisateur;
  }

  RecupMailUserConn(){
    return this.mailConn;
  }
  AjouterUser(user: any) {
    this.users.push(user);
  }
  Sedeconnecter(){
    this.connected = false;
  }
}
