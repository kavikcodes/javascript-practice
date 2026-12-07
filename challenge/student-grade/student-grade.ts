

export function isFindStudentGrade(grade:number){
 
  if(!Number.isFinite(grade))
   throw new RangeError("Grade must be infinite");
  
  if(grade < 0 || grade > 100)
   throw new TypeError("Grade score give 0 to 100")

  switch(true){
   case grade >= 90 : return "A";
   case grade >= 75 : return "B";
   case grade >= 60 : return "C";
   case grade >= 40 : return "D";
   case grade >= 1  : return "F";
   default : return "NOT GRADE FOR SCORE"  
  }
   
}