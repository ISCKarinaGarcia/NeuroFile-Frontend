import { Injectable } from '@angular/core';
import * as moment from 'moment';
import pdfMake from 'pdfmake/build/pdfmake';
import pdfFonts from 'pdfmake/build/vfs_fonts';
pdfMake.vfs = pdfFonts.pdfMake.vfs;
import { ExpedientsService } from '../../expedients/expedients.service';
import { Response } from 'src/app/interfaces/response/response.interface';
@Injectable({
  providedIn: 'root'
})
export class ExportExpedientService {

  _id:any;
  expediente:any

  constructor(
    private expedientesServices: ExpedientsService
  ){}

  public main(id:string){

      this.expedientesServices.getExpedient(id)
        .subscribe((res:Response) => {          
          this.expediente = res.data
          this.createPDF()

        });
  }

  public crearEstructuraSintoma(sintomas){
    let sintomas_created= []
    sintomas.forEach((sintoma:any) => {
      sintomas_created.push(sintoma.sintoma)
    })
    return sintomas_created
  }

  public crearEstructuraImpresionesDiagnosticas(impresiones_diagnositcas){
    var estructure = [
      {
        table: {          
          layout: 'lightHorizontalLines',
          widths:[],
          heights:[],
          body:[
          ]
        }
      }
    ]


    impresiones_diagnositcas.forEach((impresion:any) => {

      let impresionesAux = []

      impresionesAux.push(impresion.eje)
      impresionesAux.push(impresion.dcm)
      impresionesAux.push(impresion.cie)
      impresionesAux.push(impresion.transtorno)

      estructure[0].table.body.push(impresionesAux)


    })

    var length_columns = estructure[0].table.body[0].length;
    var width_column = (100/length_columns)
    var widthToString = `${width_column.toString()}%`

    do {
      estructure[0].table.widths.push(widthToString)
      length_columns--
    } while (length_columns > 0);

    let length_rows = estructure[0].table.body.length * estructure[0].table.widths.length

    do {
      estructure[0].table.heights.push(20)
      length_rows--

    } while (length_rows > 0);
    return estructure



    /*
              //IMPRESIONES DIAGNOSTICAS
              [
                {
                  table:{
                    widths: ['20%','20%','20%','20%','20%','20%'],
                    heights: [20,30],
                    body:[
                      ['Eje','Código','DCM','CIE','Transtorno'],
                      impresiones_diagnosticas


                    ]
                  }
                }
              ],
    */
  }

  public crearEstructuraModalidadTerapeutica(modalidad_terapeutica){    
    var estructure = [
      {
        table: {
          layout: 'lightHorizontalLines',
          widths:['5%','5%','5%','5%','7%','73%'],
          heights:[],
          body:[
            ['TI','TF','TP','TG','Otra','Fundamento']
          ]
        }
      }
    ]





      let modalidadesAux = []
      
      modalidadesAux.push(modalidad_terapeutica.ti == true  ? modalidad_terapeutica.ti = 'Si' : modalidad_terapeutica.ti = 'No')
      modalidadesAux.push(modalidad_terapeutica.tf == true  ? modalidad_terapeutica.tf = 'Si' : modalidad_terapeutica.tf = 'No')
      modalidadesAux.push(modalidad_terapeutica.tp == true  ? modalidad_terapeutica.tp = 'Si' : modalidad_terapeutica.tp = 'No')
      modalidadesAux.push(modalidad_terapeutica.tg == true  ? modalidad_terapeutica.tg = 'Si' : modalidad_terapeutica.tg = 'No')
      modalidadesAux.push(modalidad_terapeutica.otra == true  ? modalidad_terapeutica.otra = 'Si' : modalidad_terapeutica.otra = 'No')
      modalidadesAux.push(modalidad_terapeutica.fundamento)

      estructure[0].table.body.push(modalidadesAux)


    let length_rows = estructure[0].table.body.length * estructure[0].table.widths.length

    do {
      estructure[0].table.heights.push(20)
      length_rows--

    } while (length_rows > 0);
    return estructure
    
  }

  public crearEstructuraSintomas(sintomas){
    var estructure = [
      {
        table: {
          layout: 'lightHorizontalLines',
          widths:['100%'],
          heights:[],
          body:[
          ]
        },
        margin: [ 0, 0, 0, 10 ]
      }
    ]

    let sintomas_length = sintomas.length
    let index = 0
    do {
      let sintomasAux = []
      sintomasAux.push(sintomas[index])
      sintomas_length--
      index++
      estructure[0].table.body.push(sintomasAux)



    } while (sintomas_length > 0);


    let length_rows = sintomas.length

    do {
      estructure[0].table.heights.push(20)
      length_rows--

    } while (length_rows > 0);


    return estructure
  }

  public obtenerSexo(sexo){

    
    let aux_sex = ''

    if (sexo == 'H'){
      aux_sex = 'Masculino'
    }else if(sexo == 'M'){
      aux_sex = 'Femenino'
    }else{
      aux_sex = 'Otro'

    }

    return aux_sex
  }

  public createPDF(){
    console.log('entra');

    
    let expediente = this.expediente[0]        
    let sintomas = this.crearEstructuraSintomas(expediente.sintomas)
    let impresiones_diagnosticas = this.crearEstructuraImpresionesDiagnosticas(expediente.impresiones_diagnosticas_dcm_cie)
    let modalidad_terapeutica = this.crearEstructuraModalidadTerapeutica(expediente.modalidad_terapeutica[0])
    
    
    let fecha = moment(new Date()).format('YYYY-MM-DD h:mm:ss')
    
    let sexo = this.obtenerSexo(expediente.sexo)

    const pdfDefinition:any = {
      content:[
        {
          layout: 'lightHorizontalLines',
          table:{
            widths: ['100%','100%','100%'],
            heights:[30,30,30,15,30,15,30,15,30,15,30,15,30,15,30,15,30,15,30,15,30,15,30,15,30,15,30,15,30,15,30,15,30,15,30,15,30,20,30,15,30,15,30,15,30,15,30],
            body:[
              //Primer renglon
              [
                {
                  columns: [
                    {
                      width:'50%',
                      text:[{text:`Id expediente: `,alignment:'left',bold:true},{text:`${expediente.id}`,alignment:'center'}]

                    },
                    {
                      width:'50%',
                      text:[{text:`Fecha Impresion: `,alignment:'left',bold:true},{text:`${fecha}`,alignment:'center'}]

                    }
                  ]

                }
              ],
              [
                {
                  columns:[
                    {
                      width:'50%',
                      text:[{text:`Nombre: `,style:['styleIndicator']},{text:`${expediente.nombre} ${expediente.apellido_paterno} ${expediente.apellido_materno}`,style:['styleContent']}]
                    },
                    {
                      width:'20%',
                      text:[{text:`Edad: `,style:['styleIndicator']},{text:`${expediente.edad}`,style:['styleContent']}]
                    },
                    {
                      width:'20%',
                      text:[{text:`Sexo: `,style:['styleIndicator']},{text:`${sexo}`,style:['styleContent']}]
                    }
                  ],
                  columnGap: 3,
                },
              ],
              //Segundo renglon
              [

                {
                  columns:[
                    {
                      width:'50%',
                      text:[{text:`Dirección: `,style:['styleIndicator']},{text:`${expediente.direccion}`,style:['styleContent']}],
                    },
                    {
                      width:'50%',
                      text:[{text:`Ocupación: `,style:['styleIndicator']},{text:`${expediente.ocupacion}`,style:['styleContent']}],
                    }
                  ],
                  columnGap: 3,
                }

              ],
              //Cuarto renglon
              [
                {
                  text:[{text:`Motivo de consulta`,style:['styleIndicatorLongContent']}]
                }
              ],
              //Quinto renglon
              [
                {
                  text:[{text:`${expediente.motivo_consulta}`,style:['styleLongContent']}],
                  margin: [0,0,0,10 ]
                }
              ],
              //SEXTO RENGLON (CIRCUNSTANCIAS DE APARICION)
              [
                {
                  text:[{text:`Circunstancias De Aparición`,style:['styleIndicatorLongContent']}],
                }
              ],
              //SEPTIMO RENGLON (CIRCUNSTANCIAS DE APARICION)
              [
                {
                  text:[{text:`${expediente.circunstancias_aparicion}`,style:['styleLongContent']}],
                  margin: [0,0,0,10 ]

                }
              ],
              
              //OCTAVO renglon (SINTOMAS)
              [
                {
                  text:[{text:`Sintomas`,style:['styleIndicatorLongContent']}],
                }

              ],
              //NOVENO renglon (SINTOMAS)
              sintomas,
              
              //DECIMO REGNLON (DESCRIPCION FÍSICA)
              [
                {
                  text:[{text:`Descripción Física`,style:['styleIndicatorLongContent']}],
                }

              ],
              //DECIMO PRIMERO renglon (DESCRIPCION FÍSICA)
              [
                {
                  text:[{text:`${expediente.descripcion_fisica}`,style:['styleLongContent']}],
                  margin: [0,0,0,10 ]


                }
              ],
              //DECIMO SEGUNDO RENGLON (DEMANDA DE TRATAMIENTO)
              [
                {
                  text:[{text:`Demanda De Tratamiento`,style:['styleIndicatorLongContent']}],
                }

              ],
              //DECIMO TERCERO renglon (DEMANDA DE TRATAMIENTO)
              [
                {
                  text:[{text:`${expediente.demanda_tratamiento}`,style:['styleLongContent']}],
                  margin: [0,0,0,10 ]


                }
              ],
              //AREA ESCOLAR
              [
                {
                  text:[{text:`Área Escolar`,style:['styleIndicatorLongContent']}],
                }

              ],
              //ÁREA ESCOLAR
              [
                {
                  text:[{text:`${expediente.area_escolar}`,style:['styleLongContent']}],
                  margin: [0,0,0,10 ]

                }
              ],
              //ACONTECIMIENTOS SIGNIFICATVIOS
              [
                {
                  text:[{text:`Acontecimientos Significativos`,style:['styleIndicatorLongContent']}],
                }

              ],
              //ACONTECIMIENTOS SIGNIFICATVIOS
              [
                {
                  text:[{text:`${expediente.acontecimientos_significativos}`,style:['styleLongContent']}],
                  margin: [0,0,0,10 ]

                }
              ],
              //DESARROLLO PSICOSEXUAL
              [
                {
                  text:[{text:`Desarrollo Psicosexual`,style:['styleIndicatorLongContent']}],
                }

              ],
              //DESARROLLO PSICOSEXUAL
              [
                {
                  text:[{text:`${expediente.desarrollo_psicosexual}`,style:['styleLongContent']}],
                  margin: [0,0,0,10 ]

                }
              ],
              //FAMILIOGRAMA
              [
                {
                  text:[{text:`Familiograma`,style:['styleIndicatorLongContent']}],
                }

              ],
              //FAMILIOGRAMA
              [
                {
                  text:[{text:`${expediente.familiograma}`,style:['styleLongContent']}],
                  margin: [0,0,0,10 ]

                }
              ],
              //AREA FAMILIAR Y DE RELACION
              [
                {
                  text:[{text:`Área Familiar y De Relación`,style:['styleIndicatorLongContent']}],
                }

              ],
              //AREA FAMILIAR Y DE RELACION
              [
                {
                  text:[{text:`${expediente.area_familiar_relacion}`,style:['styleLongContent']}],
                  margin: [0,0,0,10 ]

                }
              ],
              //MAPEO FAMILIAR
              [
                {
                  text:[{text:`Mapeo Familiar`,style:['styleIndicatorLongContent']}],
                }

              ],
              //MAPEO FAMILIAR
              [
                {
                  text:[{text:`${expediente.mapeo_familiar}`,style:['styleLongContent']}],
                  margin: [0,0,0,10 ]

                }
              ],
              //IMPRESION DIAGNOSTICA DE LA FAMILIA
              [
                {
                  text:[{text:`Impresión Diagnóstica De La Familia`,style:['styleIndicatorLongContent']}],
                }

              ],
              //IMPRESION DIAGNOSTICA DE LA FAMILIA
              [
                {
                  text:[{text:`${expediente.impresiones_diagnosticas_familia}`,style:['styleLongContent']}],
                  margin: [0,0,0,10 ]

                }
              ],
              //HIPOTESIS FAMILIAR
              [
                {
                  text:[{text:`Hipótesis Familiar`,style:['styleIndicatorLongContent']}],
                  margin: [0,20,0,10 ]

                }

              ],
              //HIPOTESIS FAMILIAR
              [
                {
                  text:[{text:`${expediente.hipotesis_familiar}`,style:['styleLongContent']}],
                  margin: [0,0,0,10 ]

                }
              ],
              //EXAMEN MENTAL
              [
                {
                  text:[{text:`Exámen Mental`,style:['styleIndicatorLongContent']}],
                }

              ],
              //EXAMEN MENTAL
              [
                {
                  text:[{text:`${expediente.examen_mental}`,style:['styleLongContent']}],
                  margin: [0,0,0,10 ]

                }
              ],
              
              //INDICACIONES DIAGNOSTICAS
              [
                {
                  text:[{text:`Indicaciones Diagnósticas`,style:['styleIndicatorLongContent']}],
                }

              ],
              //INDICACIONES DIAGNOSTICAS
              [
                {
                  text:[{text:`${expediente.indicaciones_diagnosticas}`,style:['styleLongContent']}],
                  margin: [0,0,0,10 ]

                }
              ],
              
              //IMPRESIONES DIAGNOSTICAS
              [
                {
                  text:[{text:`Impresiones Diagnósticas`,style:['styleIndicatorLongContent']}],
                }
              ],
              //IMPRESIONES DIAGNOSTICAS
              impresiones_diagnosticas,
            
              //FOCO TERAPEUTICO
              [
                {
                  text:[{text:`Fóco Terapéutico`,style:['styleIndicatorLongContent']}],
                  margin: [0,10,0,0]
                }

              ],
              //FOCO TERAPÉTUCIO
              [
                {
                  text:[{text:`${expediente.foco_terapeutico}`,style:['styleLongContent']}],
                  margin: [0,0,0,10]
                }
              ],
             
              //MODALIDAD TERAPEUTICA
              [
                {
                  text:[{text:`Modalidad Terapéutica`,style:['styleIndicatorLongContent']}],
                  margin: [0,0,0,10 ]

                }
              ],
              //MODALIDAD TERAPEUTICA
              [
                modalidad_terapeutica
              ],
              
              //OBJETIVO TERAPEUTICO
              [
                {
                  text:[{text:`Objetivo Terapéutico`,style:['styleIndicatorLongContent']}],
                }

              ],
              //OBJETIVO TERAPEUTICO
              [
                {
                  text:[{text:`${expediente.objetivo_terapeutico}`,style:['styleLongContent']}],
                  margin: [0,0,0,10 ]

                }
              ],
              //ESTRATRGIAS TERAPEUTICAS
              [
                {
                  text:[{text:`Estratégias Terapéuticas`,style:['styleIndicatorLongContent']}],
                }

              ],
              //ESTRATEGIAS TERAPEUTICAS
              [
                {
                  text:[{text:`${expediente.estrategia_terapeutica}`,style:['styleLongContent']}],
                  margin: [0,0,0,10 ]


                }
              ],
              //PRONOSTICO TERAPEUTICO
              [
                {
                  text:[{text:`Pronóstico Terapéutico`,style:['styleIndicatorLongContent']}],
                }

              ],
              //PRONOSTICO TERAPEUTICO
              [
                {
                  text:[{text:`${expediente.pronostico_terapeutico}`,style:['styleLongContent']}],
                  margin: [0,0,0,10 ]


                }
              ],

            ]
          }

        },

      ],
      styles:{
        styleIndicator:{
          fontSize:14,
          bold:true,
          alignment:'center'
        },
        styleContent:{
          fontSize:12,
          alignment:'center'
        },
        styleIndicatorLongContent:{
          fontSize:14,
          bold:true,
          alignment:'center'
        },
        styleLongContent:{
          fontSize:12,
          alignment:'justify'
        }
      }
    }

    const pdf = pdfMake.createPdf(pdfDefinition);
    pdf.open()
    pdf.download(`${expediente.nombre}-${expediente.apellido_materno}-${expediente.apellido_paterno}`)

  }

}
