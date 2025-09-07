import { PatientInterface } from "../patient/patient.interface"

export interface ExpedientInterface {
    patient:PatientInterface,
    expedient:{
        reason_of_consultation:string,
        circunstances_of_appearance:string,
        sintoms:string[],
        physical_description:string,
        demand_of_treatment:string,
        school_area:string,
        work_area:string,
        significative_events:string,
        psychosexual_development:string,
        familiogram:string,
        relationship_and_family_area:string,
        family_mapping:string,
        family_diagnostic_impressions:string,
        family_hypothesis: string,
        mind_test:string,
        diagnostic_indications:string,
        diagnostic_impresions_whith_dcm_and_cie:JSON[] | any[],
        therapeutic_modality: JSON[] | any[],
        therapeutic_objective: string | null,
        therapeutic_strategies: string,
        therapeutic_pronostic: string | null,
        therapeutic_focus: string | null
    }
}

