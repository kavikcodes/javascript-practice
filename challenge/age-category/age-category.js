

 export function findAgeCategory(age){
  
  if(typeof age !== 'number')
    throw new TypeError("Age must be number");

  if(!Number.isFinite(age))
   throw new RangeError("Age must be finite");
  
  if(age < 0) throw new TypeError("Age must be positive");

  switch(true){
   case age <= 12 : return "Child";
   case age <= 19 : return "Teen";
   case age <= 59 : return "Adult";
   default : return "Senior"
  }
  
 }