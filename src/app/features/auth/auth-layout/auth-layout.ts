import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AuthSidePanelComponent } from "../auth-side-panel/auth-side-panel";


@Component({
  selector: 'app-auth-layout',
  standalone: true,   
  imports: [RouterOutlet, AuthSidePanelComponent],
  templateUrl: './auth-layout.html',
  styleUrls: ['./auth-layout.scss'],
})
export class AuthLayoutComponent {

}
