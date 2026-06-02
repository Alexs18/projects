import { Component, OnInit, AfterViewInit, OnDestroy } from '@angular/core';
import { FormGroup, FormControl, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { calculatediferentdays, currentdate, getdayofweek, getdaterestday, diferenthours } from '../../entyties/dates/manage-dates';
import { alert } from '../../entyties/alerts/manage-alerts';
import { calculetime, bases } from '../../interfaces/times/calcultetime';
import { interval } from 'rxjs';
import { ChangeDetectorRef, inject, DestroyRef } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { NgbPaginationModule } from '@ng-bootstrap/ng-bootstrap';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop'

@Component({
  selector: 'app-extra-times',
  imports: [ReactiveFormsModule, CurrencyPipe, NgbPaginationModule, FormsModule],
  standalone: true,
  templateUrl: './extra-times.html',
  styleUrl: './extra-times.css',
})
export class ExtraTimes  implements OnInit, AfterViewInit {
  controlcalculos = new FormGroup({
    sueldoBase: new FormControl(''),
    hora_ingreso_habitual: new FormControl('00:00'),
    hora_salida_habitual: new FormControl('00:00'),
    horarioIngreso: new FormControl(currentdate()),
    horarioSalida: new FormControl(currentdate())
  });

  suscribevalue:any; 
  page: number = 1;
  pageSize: number = 5;

  hourstables:calculetime[] = [];
  bases:bases = {money_per_hour:0,money_per_hour_fifty_percent:0,money_per_hour_hundred_percent:0};

  _showbases:string = '';
  _contenttying:string = `
    CALCULA TUS HORAS EXTRAS DE 
    FORMA RAPIDA Y SENCILLA SIN NECESIDAD DE HACER CALCULOS MANUALES O USAR HERRAMIENTAS COMPLEJAS
  `;
  private destroyRef = inject(DestroyRef)

  
  constructor(
    private cdr: ChangeDetectorRef,
  ){
    
  }

  contenttying: string = '';

  ngOnInit(){
   
  }
  ngAfterViewInit(){
    let punter = -1;
    interval(50)
    .subscribe(()=>{
      if(this.contenttying.length <= this._contenttying.length){
        punter++;
        this.contenttying += this._contenttying[punter] !== undefined ?
        this._contenttying[punter] : '';
        this.cdr.detectChanges();
      }
    })
  }

   get paginatedHoursTables(): any[] {
    const startIndex = (this.page - 1) * this.pageSize;
    return this.hourstables.slice(startIndex, startIndex + this.pageSize);
  }


  createweek(){

    const date = this.controlcalculos.get('horarioIngreso')?.value || currentdate();
    const date1 =this.controlcalculos.get('horarioSalida')?.value || currentdate();
    const dif = calculatediferentdays(date, date1);
    if(dif < 0){
      return alert('warning', 'ATENCIÓN' ,'Para realizar el cálculo, la fecha de salida debe ser mayor a la fecha de ingreso'); 
    }
    console.log('si avisa')
    return this.createstructuretable(dif);

  }

  createstructuretable(ndays:number){

    this.hourstables = [];
    
    for(let i = 0; i < ndays; i++){

      this.hourstables.push({
        date:getdayofweek(getdaterestday(this.controlcalculos.get('horarioSalida')?.value || currentdate(), i)).toString(),
        day_of_week:getdaterestday(this.controlcalculos.get('horarioSalida')?.value || currentdate(), i),
        hours_in:this.controlcalculos.get('hora_ingreso_habitual')?.value || '',
        hours_out:this.controlcalculos.get('hora_salida_habitual')?.value || '',
        fifty_percent:'',
        hundred_percent:'',
        total_hours:'',
        total_money:0
      })

    }
    this.hourstables.push({date:getdayofweek(getdaterestday(this.controlcalculos.get('horarioIngreso')?.value || currentdate(), 0)).toString(),
      day_of_week:getdaterestday(this.controlcalculos.get('horarioIngreso')?.value || currentdate(), 0), 
      hours_in:this.controlcalculos.get('hora_ingreso_habitual')?.value || '',
      hours_out:this.controlcalculos.get('hora_salida_habitual')?.value || '',
      fifty_percent:'',
      hundred_percent:'',
      total_hours:'',
      total_money:0})
    this.hourstables.reverse();
  
  }
  calculateextrahours(day_of_week:string, data:any){

    if(this.controlcalculos.get('sueldoBase')?.value === ''){
      return alert('warning', 'ATENCIÓN' ,'DEBES INGRESAR UN SUELDO BASE PARA REALIZAR EL CALCULO'); 
    }
    const gethourstable = this.hourstables.find(item => item.day_of_week === day_of_week);
    if(gethourstable === undefined){
      return ''
    }
    if(gethourstable.hours_out == this.controlcalculos.get('hora_salida_habitual')?.value){
      return alert('warning', 'ATENCIÓN' ,'NO TIENES HORAS EXTRAS ESTE DIA');
    }

    if(gethourstable.date === 'Sábado' || gethourstable.date === 'Domingo'){
      gethourstable.hundred_percent = diferenthours(this.controlcalculos.get('hora_salida_habitual')?.value || '', gethourstable.hours_out) * this.bases.money_per_hour_hundred_percent;
      return gethourstable.total_money = (gethourstable.fifty_percent + gethourstable.hundred_percent).toString();
    }

    if(gethourstable.hours_out > '00:00' && gethourstable.hours_in <= '23:99'){
      gethourstable.fifty_percent = diferenthours(this.controlcalculos.get('hora_salida_habitual')?.value || '', gethourstable.hours_out) * this.bases.money_per_hour_fifty_percent;
      gethourstable.total_money = (gethourstable.fifty_percent + gethourstable.hundred_percent).toString();
    }

  }

  calculatebases(){
    this._showbases = '';
    if(!this.showbases()){
      return ;
    }
    const money_per_hour = parseInt(this.controlcalculos.get('sueldoBase')?.value || '0', 10) / 240;
    const money_per_hour_fifty_percent = money_per_hour * 1.5;
    const money_per_hour_hundred_percent = money_per_hour * 2;
    this.bases = {money_per_hour, money_per_hour_fifty_percent, money_per_hour_hundred_percent};
    this._showbases = ` BENEFICIO $${money_per_hour.toFixed(2)} POR HORA, $${money_per_hour_fifty_percent.toFixed(2)} POR HORAS AL 50% Y $${money_per_hour_hundred_percent.toFixed(2)} POR HORAS AL 100%`;

  }

  updateHoursIn(item: any, event: any) {
    const newValue = event.target.innerText;
    item.hours_in = newValue;
  }

  updateHoursOut(item: any, event: any) {
    const newValue = event.target.innerText;
    item.hours_out = newValue;
  }


  showbases():boolean{
    return this.controlcalculos.get('sueldoBase')?.value !== '' && this.controlcalculos.get('hora_ingreso_habitual')?.value !== '00:00' && this.controlcalculos.get('hora_salida_habitual')?.value !== ''
  }
 

}
