import { Injectable, OnInit } from '@angular/core';
import * as moment from 'moment';
import pdfMake from 'pdfmake/build/pdfmake';
import pdfFonts from 'pdfmake/build/vfs_fonts';
pdfMake.vfs = pdfFonts.pdfMake.vfs;

@Injectable({
  providedIn: 'root'
})
export class ExportNoteService{

  constructor() { }


  public exportClinicalNote(data){    
    const pdfDefinition:any = {
      content:[
        {
          layout:'noBorder',
          table:{
            widths: ['100%'],
            heights:[30,30,30],
            body:[
              [
                {
                  columns:[
                    {
                      width: '*',
                      text:[{text:`Nombre: `,style:['styleIndicator']},{text:`${data.nombre} ${data.apellido_paterno} ${data.apellido_materno}`,style:['styleContent']}],
                    },
                    {
                      width: '*',
                      text:[{text:`Creación: `,style:['styleIndicator']},{text:`${data.fecha}`,style:['styleContent']}]
                    },
                    {
                      width: '*',
                      text:[{text:`Id: `,style:[{alignment:'center',bold:true,fontSize:14}]},{text:`${data.id}`,style:['styleContent']}]

                    }
                  ],

                }
              ],
              [
                {
                  text:[{text:`Nota Clínica `,style:['styleIndicatorLongContent']}],
                  margin: [ 5, 10, 5, 10 ]

                }
              ],
              [
                {
                  text:[{text:`${data.nota} `,style:['styleLongContent']}],
                  margin: [ 5, 10, 5, 10 ]

                }
              ],
              [
                {
                  text:[{text:`Fecha de impresión: `,style:[{alignment:'right',bold:true}]},{text:`${moment(new Date()).format('YYYY-MM-DD h:mm:ss')} `,style:[{alignment:'right'}]}],

                }
              ]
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
   //pdf.download(`${expediente.paciente.nombre}-${expediente.paciente.apellido_materno}-${expediente.paciente.apellido_paterno}`)

  }

}
