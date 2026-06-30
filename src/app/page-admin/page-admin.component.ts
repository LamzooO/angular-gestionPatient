import { Component } from '@angular/core';
import {NavbarAdminComponent} from '../Navbars/navbar-admin/navbar-admin.component';
import {RouterOutlet} from '@angular/router';

@Component({
  selector: 'app-page-admin',
  standalone:true,
  imports: [NavbarAdminComponent, RouterOutlet],
  templateUrl: './page-admin.component.html',
  styleUrl: './page-admin.component.css'
})
export class PageAdminComponent {

}
