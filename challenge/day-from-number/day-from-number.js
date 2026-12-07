

export function findDay(num){
 
  if(typeof num !== 'number')
   throw new TypeError("Input must be number");

  if(!Number.isInteger(num))
   throw new TypeError("Input must be integer") 
  
  if(!/^\d{1}$/.test(String(num)))
   throw new TypeError("Input must be digit");

  switch(num){
   case 1 : return "MONDAY";
   case 2 : return "TUESDAY";
   case 3 : return "WEDNESDAY";
   case 4 : return "THURSDAY";
   case 5 : return "FRIDAY";
   case 6 : return "SATURDAY";
   case 7 : return "SUNDAY";
   default : return "NOT VALID DAY"
  }

}