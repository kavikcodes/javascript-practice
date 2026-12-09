

 export function isCharacterType(char:any) {
  
  return char >= "A" && char <= "Z" ? "UPPERCASE" :
         char >= "a" && char <= "z" ? "LOWERCASE" :
         char >= "0" && char <= "9" ? "DIGITS" :
         "SPECIAL";
}