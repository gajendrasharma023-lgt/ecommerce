import { RouterModule, Routes } from '@angular/router';
import { Home } from './home/home';
import { SellerAuth } from './seller-auth/seller-auth';
import { NgModel } from '@angular/forms';

export const routes: Routes = [
    {
        path: '',
        component:Home
    },
    {
        path: 'seller-auth',
        component:SellerAuth
    }
    
];
// @NgModel({
//     import: [RouterModule.forRoot(routes)],
//     exports: [RouterModule]
// })


// export class AppRoutingModule { }
