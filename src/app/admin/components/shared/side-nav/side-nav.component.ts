import { Component, inject } from '@angular/core';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { Observable } from 'rxjs';
import { map, shareReplay } from 'rxjs/operators';
import { UserDataService } from 'src/app/services/user-data/user-data.service';
import { AuthService } from 'src/app/services/auth/auth.service';
@Component({
  selector: 'app-side-nav',
  templateUrl: './side-nav.component.html',
  styleUrls: ['./side-nav.component.css']
})
export class SideNavComponent {
  private breakpointObserver = inject(BreakpointObserver);

  constructor(private userDataService:UserDataService,private authService:AuthService){

  }

  isHandset$: Observable<boolean> = this.breakpointObserver.observe(Breakpoints.Handset)
    .pipe(
      map(result => result.matches),
      shareReplay()
    );

    user = this.userDataService.getUserData()

    logout(){
      this.authService.logout()
    }
}
