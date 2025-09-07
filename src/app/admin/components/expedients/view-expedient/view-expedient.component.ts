import { Component } from '@angular/core';
import { FormBuilder, Validators, FormControl, FormArray } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { Router, ActivatedRoute } from '@angular/router';
import { ExpedientInterface } from 'src/app/interfaces/expedients/expedient.interface';
import { NotesFilters } from 'src/app/interfaces/notes/notes.filter';
import { ExpedientsService } from 'src/app/services/expedients/expedients.service';
import { UserDataService } from 'src/app/services/user-data/user-data.service';
import { Response as ResponseInterface } from 'src/app/interfaces/response/response.interface';
import Swal from 'sweetalert2';
import { NotesService } from 'src/app/services/notes/notes.service';
@Component({
  selector: 'app-view-expedient',
  templateUrl: './view-expedient.component.html',
  styleUrls: ['./view-expedient.component.css']
})
export class ViewExpedientComponent {
  constructor(private fb:FormBuilder,
    private expedientsService:ExpedientsService,
    private userDataService:UserDataService,
    private router:Router,
    private activatedRoute:ActivatedRoute,
    public dialog: MatDialog,
    private clinicalNotesService:NotesService,
    ){
  }

  ngOnInit(): void {
    this.activatedRoute.paramMap.subscribe(params => {
      this.expedient_id = params.get('id')!      
    })

    //Set the value of the expedient's form controls
    this.setExpedientData()

  }


  expedient_id = ''

  expedient = this.fb.group({
    //PATIENT CONTROLS
    name: this.fb.control('Ingrese un dato',[Validators.required,Validators.maxLength(60),Validators.pattern('[0-9a-z-A-Záéíóú.,?¿ñÑ/?: ]*')]),
    lastname: this.fb.control('Ingrese un dato',[Validators.required,Validators.maxLength(60),Validators.pattern('[0-9a-z-A-Záéíóú.,?¿ñÑ/?: ]*')]),
    second_lastname: this.fb.control('Ingrese un dato',[Validators.required,Validators.maxLength(60),Validators.pattern('[0-9a-z-A-Záéíóú.,?¿ñÑ/?: ]*')]),
    ocupation: this.fb.control('Ingrese un dato',[Validators.required,Validators.maxLength(60),Validators.pattern('[0-9a-z-A-Záéíóú.,?¿ñÑ/?: ]*')]),
    age: this.fb.control('25',[Validators.required,Validators.maxLength(3),Validators.pattern('[0-9]*')]),
    sex: this.fb.control('Ingrese un dato',[Validators.required,Validators.maxLength(60)]),
    address: this.fb.control('Ingrese un dato',[Validators.required,Validators.maxLength(60),Validators.pattern('[0-9a-z-A-Záéíóú.,?¿ñÑ/?: ]*')]),
    phone: this.fb.control('',[Validators.required,Validators.maxLength(12),Validators.pattern('[0-9]*')]),
    //EXPEDINT CONTROLS
    reason_of_consultation: this.fb.control('Ingrese un dato',[Validators.required,Validators.maxLength(1000),Validators.pattern('[0-9a-z-A-Záéíóú.,?¿ñÑ/?: ]*')]),
    circunstances_of_appearance: this.fb.control('Ingrese un dato',[Validators.required,Validators.maxLength(1000),Validators.pattern('[0-9a-z-A-Záéíóú.,?¿ñÑ/?: ]*')]),
    sintoms: this.fb.array([],[Validators.required,Validators.maxLength(50)]),
    physical_description: this.fb.control('Ingrese un dato',[Validators.required,Validators.maxLength(1000),Validators.pattern('[0-9a-z-A-Záéíóú.,?¿ñÑ/?: ]*')]),
    demand_of_treatment:  this.fb.control('Ingrese un dato',[Validators.required,Validators.maxLength(1000),Validators.pattern('[0-9a-z-A-Záéíóú.,?¿ñÑ/?: ]*')]),
    school_area:  this.fb.control('Ingrese un dato',[Validators.required,Validators.maxLength(1000),Validators.pattern('[0-9a-z-A-Záéíóú.,?¿ñÑ/?: ]*')]),
    work_area:  this.fb.control('Ingrese un dato',[Validators.required,Validators.maxLength(1000),Validators.pattern('[0-9a-z-A-Záéíóú.,?¿ñÑ/?: ]*')]),
    significative_events: this.fb.control('Ingrese un dato',[Validators.required,Validators.maxLength(1000),Validators.pattern('[0-9a-z-A-Záéíóú.,?¿ñÑ/?: ]*')]),
    psychosexual_development: this.fb.control('Ingrese un dato',[Validators.required,Validators.maxLength(1000),Validators.pattern('[0-9a-z-A-Záéíóú.,?¿ñÑ/?: ]*')]),
    familiogram: this.fb.control('Ingrese un dato',[Validators.required,Validators.maxLength(1000),Validators.pattern('[0-9a-z-A-Záéíóú.,?¿ñÑ/?: ]*')]),
    relationship_and_family_area: this.fb.control('Ingrese un dato',[Validators.required,Validators.maxLength(1000),Validators.pattern('[0-9a-z-A-Záéíóú.,?¿ñÑ/?: ]*')]),
    family_mapping: this.fb.control('Ingrese un dato',[Validators.required,Validators.maxLength(1000),Validators.pattern('[0-9a-z-A-Záéíóú.,?¿ñÑ/?: ]*')]),
    family_diagnostic_impressions: this.fb.control('Ingrese un dato',[Validators.required,Validators.maxLength(1000),Validators.pattern('[0-9a-z-A-Záéíóú.,?¿ñÑ/?: ]*')]),
    family_hypothesis: this.fb.control('Ingrese un dato',[Validators.required,Validators.maxLength(1000),Validators.pattern('[0-9a-z-A-Záéíóú.,?¿ñÑ/?: ]*')]),
    mind_test: this.fb.control('Ingrese un dato',[Validators.required,Validators.maxLength(1000),Validators.pattern('[0-9a-z-A-Záéíóú.,?¿ñÑ/?: ]*')]),
    diagnostic_indications:this.fb.control('Ingrese un dato',[Validators.required,Validators.maxLength(1000),Validators.pattern('[0-9a-z-A-Záéíóú.,?¿ñÑ/?: ]*')]),
    therapeutic_modality:this.fb.array([],[Validators.maxLength(1000)]),
    therapeutic_objective: this.fb.control('Ingrese un dato',[Validators.required,Validators.maxLength(1000),Validators.pattern('[0-9a-z-A-Záéíóú.,?¿ñÑ/?: ]*')]),
    therapeutic_pronostic: this.fb.control('Ingrese un dato',[Validators.required,Validators.maxLength(1000),Validators.pattern('[0-9a-z-A-Záéíóú.,?¿ñÑ/?: ]*')]),
    therapeutic_focus: this.fb.control('Ingrese un dato',[Validators.required,Validators.maxLength(1000),Validators.pattern('[0-9a-z-A-Záéíóú.,?¿ñÑ/?: ]*')]),
    diagnostic_impresions_whith_dcm_and_cie:this.fb.array([],[Validators.required,Validators.maxLength(1000)]),
    therapeutic_strategies:  this.fb.control('Ingrese un dato',[Validators.required,Validators.maxLength(1000),Validators.pattern('[0-9a-z-A-Záéíóú.,?¿ñÑ/?: ]*')]),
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
  sintoms_control =  this.fb.control('Ingrese un dato',[Validators.required,Validators.maxLength(50),Validators.pattern('[a-zA-Záéíóú. ]*')])
  showSintoms = false

  //Therapeutic modality
  therapeutic_modality_fundament = this.fb.control('Ingrese un dato',[Validators.required,Validators.maxLength(1000),Validators.pattern('[0-9a-zA-Záéíóú., ]*')])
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
  therapeutic_modality_aux = this.fb.control('TI',[Validators.required,Validators.maxLength(50),Validators.pattern('[0-9a-zA-Záéíóú., ]*')])
  showTerapeuticModalitys = false

  //Diagnostic impresion with dcm and cie
  dcm = this.fb.control('100',[Validators.required,Validators.maxLength(50),Validators.pattern('[0-9a-zA-Záéíóú., ]*')])
  cie = this.fb.control('120',[Validators.required,Validators.maxLength(50),Validators.pattern('[0-9a-zA-Záéíóú., ]*')])
  axis = this.fb.control('200',[Validators.required,Validators.maxLength(50),Validators.pattern('[0-9a-zA-Záéíóú., ]*')])
  transtorn = this.fb.control('Bipolar',[Validators.required,Validators.maxLength(50),Validators.pattern('[0-9a-zA-Záéíóú., ]*')])
  showDiagnosticImpresionsWithDcmAndCie = false




  //Set the controls values of the expedient formgroup at the values geted from the database
  setExpedientData(){
    this.expedientsService.getExpedient(this.expedient_id)
      .subscribe((res:ResponseInterface) => {
        if (res.result) {
          
          
          //SET THE CONTROLS OF THE EXPEDIENT FORM WITH THE DATA GETED
          this.expedient.controls.name.setValue(res.data[0].nombre)
          this.expedient.controls.lastname.setValue(res.data[0].apellido_paterno)
          this.expedient.controls.second_lastname.setValue(res.data[0].apellido_materno)
          this.expedient.controls.age.setValue(res.data[0].edad)
          switch (res.data[0].sexo) {
            case 'H':
              this.expedient.controls.sex.setValue('Masculino')
              break;
            case 'M':
              this.expedient.controls.sex.setValue('Femenino')
              break;
          
            default:
              this.expedient.controls.sex.setValue('Otro')
              break;
          }
          this.expedient.controls.address.setValue(res.data[0].direccion)
          this.expedient.controls.phone.setValue(res.data[0].telefono)
          this.expedient.controls.ocupation.setValue(res.data[0].ocupacion)
          this.expedient.controls.reason_of_consultation.setValue(res.data[0].motivo_consulta)
          this.expedient.controls.circunstances_of_appearance.setValue(res.data[0].circunstancias_aparicion)
          this.expedient.controls.physical_description.setValue(res.data[0].descripcion_fisica)
          this.expedient.controls.demand_of_treatment.setValue(res.data[0].demanda_tratamiento)
          this.expedient.controls.school_area.setValue(res.data[0].area_escolar)
          this.expedient.controls.work_area.setValue(res.data[0].area_laboral)
          this.expedient.controls.significative_events.setValue(res.data[0].acontecimientos_significativos)
          this.expedient.controls.psychosexual_development.setValue(res.data[0].desarrollo_psicosexual)
          this.expedient.controls.familiogram.setValue(res.data[0].familiograma)
          this.expedient.controls.relationship_and_family_area.setValue(res.data[0].area_familiar_relacion)
          this.expedient.controls.family_mapping.setValue(res.data[0].mapeo_familiar)
          this.expedient.controls.family_diagnostic_impressions.setValue(res.data[0].impresiones_diagnosticas_familia)
          this.expedient.controls.family_hypothesis.setValue(res.data[0].hipotesis_familiar)
          this.expedient.controls.mind_test.setValue(res.data[0].examen_mental)
          this.expedient.controls.diagnostic_indications.setValue(res.data[0].indicaciones_diagnosticas)
          this.expedient.controls.therapeutic_focus.setValue(res.data[0].foco_terapeutico)
          this.expedient.controls.therapeutic_objective.setValue(res.data[0].objetivo_terapeutico)
          this.expedient.controls.therapeutic_strategies.setValue(res.data[0].estrategia_terapeutica)
          this.expedient.controls.therapeutic_pronostic.setValue(res.data[0].pronostico_terapeutico)
          this.therapeutic_modality_fundament.setValue(res.data[0].modalidad_terapeutica[0].fundamento)
          
          //Set therapeutic modality
          res.data[0].modalidad_terapeutica.forEach((data:any) => {
            data.ti == true ? this.therapeutic_modality_aux.setValue('TI') : null
            data.tf == true ? this.therapeutic_modality_aux.setValue('TF') : null
            data.tp == true ? this.therapeutic_modality_aux.setValue('TP') : null
            data.tg == true ? this.therapeutic_modality_aux.setValue('TG') : null
            data.otra == true ? this.therapeutic_modality_aux.setValue('Otra') : null

          })

          //SET THE ARRAY CONTROLS OF THE EXPEDIENT FORM WITH THE DATA GETED

          //Set sintoms array form value
          let formArraySintoms = this.expedient.get('sintoms') as FormArray
          res.data[0].sintomas.forEach((sintom:any) => {
            let auxFormGroup = this.fb.group({})
            auxFormGroup.addControl('sintom',this.fb.control(sintom))
            formArraySintoms.push(auxFormGroup)
          })


          //Set diagnostic impresions dcm cie array form value
          let formArrayDiagnosticImpresions = this.expedient.get('diagnostic_impresions_whith_dcm_and_cie') as FormArray
          res.data[0].impresiones_diagnosticas_dcm_cie.forEach((impresion:any) => {
            let auxFormGroup = this.fb.group({})
            auxFormGroup.addControl('dcm',this.fb.control(impresion.dcm))
            auxFormGroup.addControl('cie',this.fb.control(impresion.cie))
            auxFormGroup.addControl('transtorn',this.fb.control(impresion.transtorno))
            auxFormGroup.addControl('axis',this.fb.control(impresion.eje))
            formArrayDiagnosticImpresions.push(auxFormGroup)
          })
        }
        
      })
  }
}
