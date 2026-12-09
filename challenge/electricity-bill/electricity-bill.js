

export function electricityBill(units){
 
  if(typeof units !== 'number')
    throw new TypeError("Amount must be number");

  if(!Number.isFinite(units))
    throw new RangeError("Amount must be finite");

  if(units < 0)
    throw new TypeError("Amount must be positive");
  
  let bills = 0;

  if(units > 300){
   bills += (units - 300) * 6;
   units = 300;  
  }

  if(units > 200){
   bills += (units - 200) * 4;
   units = 200;  
  }

  if(units > 100){
   bills += (units - 100) * 2.5;
   units = 100;  
  }
  
  bills += units * 1.5;  

  return Number(bills).toFixed(2)
  
}