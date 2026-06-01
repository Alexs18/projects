import Dayjs from 'dayjs'
import customParseFormat from 'dayjs/plugin/customParseFormat';
Dayjs.extend(customParseFormat);

export function calculatediferentdays(date:string, date1:string):number{

    const dateinit = Dayjs(date, 'YYYY-MM-DD');
    const dateend = Dayjs(date1, 'YYYY-MM-DD');
    const dif = dateend.diff(dateinit, 'days');

    return dif;

}

export function simpledate(simpledate:string){
    return Dayjs(simpledate,'YYYY-MM-DD');
}

export function currentdate(){
    return Dayjs().format('YYYY-MM-DD');
}

export function diferenthours(hourin: string, houroout: string): number {

    const hourinformat = Dayjs(hourin.trim(), 'HH:mm');
    const houroinformat = Dayjs(houroout.trim(), 'HH:mm');

    if (!hourinformat.isValid() || !houroinformat.isValid()) {
        console.error('Una de las horas no tiene el formato correcto');
        return 0;
    }

    const dif = houroinformat.diff(hourinformat, 'hours', true);
    return dif;
}

export function getdayofweek(date:string):string{

    const dayofweek = Dayjs(date, 'YYYY-MM-DD').day();
    
    switch(dayofweek){
        case 0:
            return 'Domingo';
        case 1:
            return 'Lunes';
        case 2:
            return 'Martes';
        case 3:
            return 'Miércoles';
        case 4:
            return 'Jueves';
        case 5:
            return 'Viernes';
        case 6:
            return 'Sábado';
    }

}

export function getdaterestday(date:string, daysmenos:number){

    const dateinit = Dayjs(date, 'YYYY-MM-DD');
    const daterest = dateinit.subtract(daysmenos, 'days').format('YYYY-MM-DD');
    return daterest;

}