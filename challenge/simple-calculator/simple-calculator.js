

export function simpleCalculator(a, b, op){
 
  if(typeof a !== 'number' || typeof b !== 'number')
   throw new TypeError("Input not a number");
  
  if(!Number.isFinite(Number(a) || !Number.isFinite(Number(b))))
   throw new RangeError("Input must be finitive");

 
  switch(op){
   case '+' : return a + b;
   case '-' : return a - b;
   case '*' : return a * b;
   case '/' : return a / b;
   case '%' : return a % b;
   default : return "Invalid Operator"
  }
}