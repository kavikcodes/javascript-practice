

export function simpleCalculator(a:number, b:number, op:string){
  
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