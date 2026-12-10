 

 export function findBMICategory(weight, height){
  
  if(typeof weight !== 'number' || typeof height !== 'number')
    throw new TypeError("Input must be number");

  if(!Number.isFinite(weight) || !Number.isFinite(height))
    throw new RangeError("Input must be finite");

  if(weight <= 0 || weight >= 700)
   throw new TypeError("Weight is not valid");

  if(height <= 0.3 || height >= 3)
   throw new TypeError("Height is not valid");  
  
  
  let BMI = 0;
  BMI = parseFloat(Number(weight / (height * height)).toFixed(1))
  console.log(BMI)
  return BMI <= 18.5 ? "Under Weight" : 
        (BMI > 18.5 && BMI <= 24.9) ? "Normal" :
        ( BMI > 24.9 && BMI <= 29.9) ? "Over weight"
         : "Obese"

 }