import { Component } from '@angular/core';
import { FormArray, FormBuilder, FormControl, Validators } from '@angular/forms';
import {  Router } from '@angular/router';
import { ExpedientInterface } from 'src/app/interfaces/expedients/expedient.interface';
import { Response as ResponseInterface } from 'src/app/interfaces/response/response.interface';
import { ExpedientsService } from 'src/app/services/expedients/expedients.service';
import { UserDataService } from 'src/app/services/user-data/user-data.service';
import Swal from 'sweetalert2';
@Component({
  selector: 'app-expedients-creation',
  templateUrl: './expedients-creation.component.html',
  styleUrls: ['./expedients-creation.component.css']
})
export class ExpedientsCreationComponent {


  constructor(private fb:FormBuilder,private expedientsService:ExpedientsService,private userDataService:UserDataService,private router:Router){
  }


  expedient = this.fb.group({
    //PATIENT CONTROLS
    name: this.fb.control('',[Validators.required,Validators.maxLength(60),]),
    lastname: this.fb.control('',[Validators.required,Validators.maxLength(60),]),
    second_lastname: this.fb.control('',[Validators.required,Validators.maxLength(60),]),
    ocupation: this.fb.control('',[Validators.required,Validators.maxLength(60),]),
    age: this.fb.control('',[Validators.required,Validators.maxLength(3),Validators.pattern('[0-9]*')]),
    sex: this.fb.control('M',[Validators.required,Validators.maxLength(60)]),
    address: this.fb.control('',[Validators.required,Validators.maxLength(60),]),
    phone: this.fb.control('',[Validators.maxLength(12),Validators.pattern('[0-9]*')]),
    //EXPEDINT CONTROLS
    reason_of_consultation: this.fb.control('',[Validators.required,Validators.maxLength(1000),]),
    circunstances_of_appearance: this.fb.control('',[Validators.required,Validators.maxLength(1000),]),
    sintoms: this.fb.array([],[Validators.required,Validators.maxLength(50)]),
    physical_description: this.fb.control('',[Validators.required,Validators.maxLength(1000),]),
    demand_of_treatment:  this.fb.control('',[Validators.required,Validators.maxLength(1000),]),
    school_area:  this.fb.control('',[Validators.required,Validators.maxLength(1000),]),
    work_area:  this.fb.control('',[Validators.required,Validators.maxLength(1000),]),
    significative_events: this.fb.control('',[Validators.required,Validators.maxLength(1000),]),
    psychosexual_development: this.fb.control('',[Validators.required,Validators.maxLength(1000),]),
    familiogram: this.fb.control('',[Validators.required,Validators.maxLength(1000),]),
    relationship_and_family_area: this.fb.control('',[Validators.required,Validators.maxLength(1000),]),
    family_mapping: this.fb.control('',[Validators.required,Validators.maxLength(1000),]),
    family_diagnostic_impressions: this.fb.control('',[Validators.required,Validators.maxLength(1000),]),
    family_hypothesis: this.fb.control('',[Validators.required,Validators.maxLength(1000),]),
    mind_test: this.fb.control('',[Validators.required,Validators.maxLength(1000),]),
    diagnostic_indications:this.fb.control('',[Validators.required,Validators.maxLength(1000),]),
    therapeutic_modality:this.fb.array([],[Validators.maxLength(1000)]),
    therapeutic_objective: this.fb.control('',[Validators.required,Validators.maxLength(1000),]),
    therapeutic_pronostic: this.fb.control('',[Validators.required,Validators.maxLength(1000),]),
    therapeutic_focus: this.fb.control('',[Validators.required,Validators.maxLength(1000),]),
    diagnostic_impresions_whith_dcm_and_cie:this.fb.array([],[Validators.required,Validators.maxLength(1000)]),
    therapeutic_strategies:  this.fb.control('',[Validators.required,Validators.maxLength(1000),]),
  })


  sex_options = [
    {
      description:'Hombre',
      value: 'H'
    },
    {
      description:'Mujer',
      value: 'M'
    },
    {
      description:'Otro',
      value: 'O'
    }
  ]
  //Sintoms
  sintoms_control =  this.fb.control('',[Validators.required,Validators.maxLength(50),])
  showSintoms = false

  //Therapeutic modality
  therapeutic_modality_fundament = this.fb.control('',[Validators.required,Validators.maxLength(1000),])
  therapeutic_modality_options = [
    {
      description: 'T.I',
      value: 'TI'
    },
    {
      description: 'T.F',
      value: 'TF'
    },
    {
      description: 'T.P',
      value: 'TP'
    },
    {
      description: 'T.G',
      value: 'TG'
    },
    {
      description: 'Otra',
      value: 'O'
    }
  ]
  therapeutic_modality_aux = this.fb.control('TI',[Validators.required,Validators.maxLength(50),])
  showTerapeuticModalitys = false


  //Diagnostic impresion with dcm and cie
  dcm = this.fb.control('',[Validators.required,Validators.maxLength(50),])
  cie = this.fb.control('',[Validators.required,Validators.maxLength(50),])
  axis = this.fb.control('',[Validators.required,Validators.maxLength(50),])
  transtorn = this.fb.control('',[Validators.required,Validators.maxLength(50),])
  showDiagnosticImpresionsWithDcmAndCie = false



  //Add an item into the control array indicated
  addItemToControlArray(controlArrayName:string,form_group_key:string[],form_controls_aux:FormControl[]){

    //Get the form array control from the expedient form
    let formArrayControl = this.expedient.get(controlArrayName) as FormArray

    //Create the new form group that will contain the new data
    let auxNewFormGroup = this.fb.group({})

    //We travel all the aux controls that works as an auxiliar 
    //Then create an new control with the key that correspond and the value of the control in these index
    form_controls_aux.forEach( (control:FormControl,index) => {
      auxNewFormGroup.addControl(`${form_group_key[index]}`,this.fb.control(control.value,[Validators.required]))
    })

  
    //Push the new form group created at the form array that corresponds
    formArrayControl.push(auxNewFormGroup)

    //Clean the aux forms after use
    form_controls_aux.forEach( (control:FormControl) => {
      control.setValue('')
      control.markAsUntouched()
      control.setErrors({
        required:false,
        pattern:false
      })
    })
    

  
  }

  //Delete an item from controla array
  deleteItemFromArray(index:number,array_control:string){
    let formArrayControl = this.expedient.get(array_control) as FormArray
    
    //Show confirm dialog
    Swal.fire({
      title: '¿Desea eliminar el dato?',
      showDenyButton: true,
      confirmButtonText: 'Si',
      denyButtonText: `No`,
    }).then((result) => {
      /* Read more about isConfirmed, isDenied below */
      if (result.isConfirmed) {
        formArrayControl.removeAt(index)
        Swal.fire('Correcto', 'Dato eliminado correctamente', 'success')
      } else if (result.isDenied) {
      }
    })
  }


  //Get the wrote of the form control value that is inside of a form array
  getWrotenLength(arrayControl:string,controlName:string,index:number){
    let control = this.expedient.get(arrayControl) as FormArray
    return control.controls[index].get(controlName)?.value.length    
  }

  //Evaluate if the form control that is inside of an Form Array has a error 
  hasError(arrayControl:string,controlName:string,index:number,errorType:string){
    let control = this.expedient.get(arrayControl) as FormArray
    return control.controls[index].get(controlName)?.hasError(errorType)  
  }


  //SaveExpedient
  saveExpedient(){

    //Create the form group of therapeutic modality 
    let formGroupTherapeuticModality = this.fb.group({
      modality: this.fb.control(this.therapeutic_modality_aux.value),
      fundament: this.fb.control(this.therapeutic_modality_fundament.value),
    })

    //Insert the form group of therapeutic modality  into the array form therapeutic_modality
    let therapeutic_modality_as_arrayForm = this.expedient.get('therapeutic_modality') as FormArray
    therapeutic_modality_as_arrayForm.push(formGroupTherapeuticModality)

    //Create the array whit the sintoms
    let sintoms_array:string[]= []
    this.expedient.controls.sintoms.value.forEach((sintom:any) => {
      sintoms_array.push(sintom.sintom)
    });

    //Create the array whit the diagnostics impresions with dcm and cie
    let diagnostic_impresions_whith_dcm_and_cie_array:any = []
    this.expedient.controls.diagnostic_impresions_whith_dcm_and_cie.value.forEach((impresion:any) => {
      let auxImpresion:any = []
      auxImpresion.push(impresion.axis)
      auxImpresion.push(impresion.dcm)
      auxImpresion.push(impresion.cie)
      auxImpresion.push(impresion.transtorn)
      diagnostic_impresions_whith_dcm_and_cie_array.push(auxImpresion)

    });

    //Create the array whit the therapeutic modalitys 
    
    let therapeutic_modality_array:any = []
    this.expedient.controls.therapeutic_modality.value.forEach((modality:any) => {
      therapeutic_modality_array.push(modality.modality)
      therapeutic_modality_array.push(modality.fundament)
    });

    let new_expedient :  ExpedientInterface = {
      patient: {
        name: this.expedient.controls.name.value!,
        age: this.expedient.controls.age.value!,
        sex: this.expedient.controls.sex.value!,
        lastname: this.expedient.controls.lastname.value!,
        second_lastname: this.expedient.controls.second_lastname.value!,
        ocupation: this.expedient.controls.ocupation.value!,
        address: this.expedient.controls.address.value!,
        status: true,
        phone: this.expedient.controls.phone.value!
      },
      expedient: {
        reason_of_consultation: this.expedient.controls.reason_of_consultation.value!,
        circunstances_of_appearance: this.expedient.controls.circunstances_of_appearance.value!,
        sintoms:  sintoms_array,
        physical_description: this.expedient.controls.physical_description.value!,
        demand_of_treatment: this.expedient.controls.demand_of_treatment.value!,
        school_area: this.expedient.controls.school_area.value!,
        work_area: this.expedient.controls.work_area.value!,
        significative_events: this.expedient.controls.significative_events.value!,
        psychosexual_development: this.expedient.controls.psychosexual_development.value!,
        familiogram: this.expedient.controls.familiogram.value!,
        relationship_and_family_area: this.expedient.controls.relationship_and_family_area.value!,
        family_mapping: this.expedient.controls.family_mapping.value!,
        family_diagnostic_impressions: this.expedient.controls.family_diagnostic_impressions.value!,
        family_hypothesis: this.expedient.controls.family_hypothesis.value!,
        mind_test: this.expedient.controls.mind_test.value!,
        diagnostic_indications: this.expedient.controls.diagnostic_indications.value!,
        diagnostic_impresions_whith_dcm_and_cie: diagnostic_impresions_whith_dcm_and_cie_array ,
        therapeutic_modality: therapeutic_modality_array,
        therapeutic_objective: this.expedient.controls.therapeutic_objective.value!,
        therapeutic_strategies: this.expedient.controls.therapeutic_strategies.value!,
        therapeutic_pronostic: this.expedient.controls.therapeutic_pronostic.value!,
        therapeutic_focus: this.expedient.controls.therapeutic_focus.value!
      }
    }

    let data = {
      expedient: new_expedient,
      user_id: this.userDataService.getUserData().id
    }


    this.expedientsService.createExpedient(data)
      .subscribe((res:ResponseInterface) => {
        if (res.result) {
          Swal.fire('Correcto','Expediente creado con exito','success')
          .then(() => {
            this.router.navigate(['/admin/expedientes'])
          })
        }
        
      })    
  }

  validateStatus(){
    if(this.expedient.status == 'INVALID'){
      Swal.fire('Advertencia','Faltan compos por completas','warning')
      this.expedient.controls.diagnostic_impresions_whith_dcm_and_cie.value.length == 0 ? Swal.fire('Advertnecia','Impresiones diagnósticas con DCM y CIE estan vacias','warning') : null
      this.expedient.controls.sintoms.value.length == 0 ? Swal.fire('Advertnecia','Los sintomas estan vacios','warning') : null

    }else{
      this.saveExpedient()
    }
  }
}
