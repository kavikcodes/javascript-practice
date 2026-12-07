

export function findLetterVowels(letter:string){ 

  const hasLetter:string = letter[0]?.trimStart()?.toLowerCase() || '';  

  if(!/^[a-zA-Z]+$/.test(hasLetter))
   throw new TypeError("Input must be letter")

  switch(hasLetter){
   case 'a' : 
   case 'e' :
   case 'i' :
   case 'u' :
   case 'o' : return 'VOWEL'   
   default : return "CONSONANT"
  } 

}