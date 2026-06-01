export interface calculetime{
    
    date: string,
    day_of_week:string;
    hours_in: string;
    hours_out: string;
    fifty_percent:number | string;
    hundred_percent:any;
    total_hours:string; 
    total_money:number | string;
}
export interface bases{
    money_per_hour:number;
    money_per_hour_fifty_percent:number;
    money_per_hour_hundred_percent:number;
}