import { Route, Routes } from "@angular/router";
import { AuthLayoutComponent } from "./auth-layout/auth-layout";
import { LoginComponent } from "./Pages/login/login";
import { RegisterComponent } from "./Pages/register/register";
import { ForgotPasswordComponent } from "./Pages/forgot-password/forgot-password";
import { VerifyOtpComponent } from "./Pages/verify-otp/verify-otp";
import { NewPasswordComponent } from "./Pages/new-password/new-password";

// export const AUTH_ROUTES:Routes=[
//     {
//         path:'',
//         component:AuthLayoutComponent,
//         children:[
//             {path:'login',component:LoginComponent},
//             {path:'register',component:RegisterComponent},
//             {path:'forgot-password',component:ForgotPasswordComponent},
//             {path:'',redirectTo:'login',pathMatch:'full'}
//         ],
//     },
// ];

export const AUTH_ROUTES: Routes = [
  {
    path: 'auth',   // 🔹 بدل ''
    component: AuthLayoutComponent,
    children: [
      { path: 'login', component: LoginComponent },
      { path: 'register', component: RegisterComponent },
      { path: 'forgot-password', component: ForgotPasswordComponent },
      { path:'verify-otp' , component: VerifyOtpComponent},
      {path:'new-password', component:NewPasswordComponent},
      { path: '', redirectTo: 'login', pathMatch: 'full' },
    ],
  },
];