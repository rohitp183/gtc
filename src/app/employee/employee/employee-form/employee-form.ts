import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormArray, FormBuilder, FormGroup, ValidationErrors, Validators } from '@angular/forms';

@Component({
  selector: 'app-employee-form',
  standalone: false,
  templateUrl: './employee-form.html',
  styleUrl: './employee-form.css'
})
export class EmployeeForm implements OnInit{

  public departments = [
    {id : 1, label : 'IT', value : 'it'},
    {id : 2, label : 'HR', value : 'hr'},
    {id : 3, label : 'Marketing', value : 'marketing'},
    {id : 4, label : 'Accounting', value : 'accounting'},
  ]

  it = ['Angular','TypeScrript','React'];
  hr = ['Recruitmnet', 'onboarding'];
  marketing = ['content','socialMedia'];
  Accounting = ['payroll','gstfiling']
  employeeForm:FormGroup
  constructor(
    private fb:FormBuilder
  ){}

  ngOnInit(){
    this.employeeForm = this.fb.group({
      firstName:[null,Validators.required],
      lastName:[null,Validators.required],
      email:[null,Validators.required],
      phone:[null,Validators.required],
      birthDate:[null,Validators.required],
      joiningDate:[null,Validators.required],
      department:[null,Validators.required],
      subDepartment:[null,Validators.required],
      employee_id:[{ value: '', disabled:true}],
      skills:this.fb.array([this.createSkillGroup()]),
    })
  }
  public createSkillGroup(){
    return this.fb.group({
      skill:[null,Validators.required],
      id:[null],
      additonalnote:[null,Validators.required]
    })
  }

  get skillArray() {
    return this.employeeForm.get('skills') as FormArray;
  }
  public isSubmit:boolean = false;
  OnSubmitForm(){
    this.isSubmit = true;
    console.log(this.employeeForm.value)
  }

  onClickReset(){
    this.employeeForm.reset()
  }

  genrateEmployeeId(){
    let formData = this.employeeForm.value;
    let fName = formData.firstName.slice(0,3).toLocaleUpperCase();
    let lName = formData.lastName.slice(0,3).toLocaleUpperCase();
    let maxFloored = Math.floor(99999);
    let random_number =  Math.floor(Math.random() * (maxFloored - 0 + 1) + 0);
    let e_Id =  fName + '_' + lName + '_' + random_number;
    this.employeeForm.get('employee_id').patchValue(e_Id)
  }

  onFirstNameChange(){
    let lName = this.employeeForm.get('lastName').value;
    if(lName){
      this.genrateEmployeeId()
    }
  }

  notMatchValidator(control: AbstractControl): ValidationErrors | null {
    let b_d = this.employeeForm.get('birthDate').value;
      if (control.value < b_d) {
        return { 'notmatch': true };
      }
      return null;
    }
  onLastNameChange(){
    let fName = this.employeeForm.get('firstName').value;
    if(fName){
      this.genrateEmployeeId()
    }
  }
  public isCheckJoinDate:boolean = false;
  public onjoiningDateChange(event){
     let b_d = this.employeeForm.get('birthDate').value;
     let selectedJoiningDate = event.target.value
      if (selectedJoiningDate < b_d) {
        this.isCheckJoinDate = true;
      } else {
        this.isCheckJoinDate = false;
      }
  }
}
