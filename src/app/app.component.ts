import { Component, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'studentragistrationform_forth';

  @ViewChild('studentForm') studentForm! : NgForm
  onSubitstd(){
    if(this.studentForm.invalid){
      this.studentForm.control.markAllAsTouched()
    }else{
      let getconfirm = confirm(`form is valid now save the data...`)
      if(getconfirm){
        this.studentForm.reset()
      }
    }
  }
}
