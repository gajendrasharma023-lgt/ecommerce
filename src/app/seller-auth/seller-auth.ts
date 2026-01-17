import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SellerService } from '../services/seller';
@Component({
  selector: 'app-seller-auth',
  imports: [FormsModule],
  templateUrl: './seller-auth.html',
  styleUrl: './seller-auth.css',
})
export class SellerAuth  implements OnInit{
constructor(private seller: SellerService){}
ngOnInit(): void {}
  signUp(data:object):void{
 console.warn(data)
this.seller.userSignUp(data).subscribe((result: any) => {
  console.log(result);
});
  }
}
