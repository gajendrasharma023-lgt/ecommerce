import { Component} from '@angular/core';
import { RouterOutlet  } from '@angular/router';
import { Header } from './header/header';
import { SellerAuth } from './seller-auth/seller-auth';
import { Home } from './home/home';
import { HttpClientModule } from '@angular/common/http';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet,  Header, HttpClientModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})

export class App {
  //  title = 'vijay sharma';
  // x=10;
  // y=20;
  // myfunction(){
  //   console.log('my function show');
  // }

  // // data type
  // name ="vijay"
  // data: string | number ="helo"
  // other:any ="name"
  // updateName(){
  //   this.name="vijay"
  //   this.data= 124
  //   this.other= {}
  // }

  // count = 0
  // handleIncrement(){
  //   this.count=this.count+1
  // }
  // handleReset(){
  //       this.count=0
  // }
  //   handleDecrement(){
  //   this.count=this.count-1
  // }
}
