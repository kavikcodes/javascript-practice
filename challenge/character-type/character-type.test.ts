import { isCharacterType } from "./character-type.ts"


test("CHARACTER", () => {
 expect(isCharacterType('A')).toBe("UPPERCASE");  
 expect(isCharacterType('S')).toBe("UPPERCASE");  
 expect(isCharacterType('Z')).toBe("UPPERCASE");  
 expect(isCharacterType('Y')).toBe("UPPERCASE");  
 expect(isCharacterType('U')).toBe("UPPERCASE");  
 expect(isCharacterType('e')).toBe("LOWERCASE");  
 expect(isCharacterType('r')).toBe("LOWERCASE");  
 expect(isCharacterType('i')).toBe("LOWERCASE");  
 expect(isCharacterType('c')).toBe("LOWERCASE");  
 expect(isCharacterType('l')).toBe("LOWERCASE");  
 expect(isCharacterType(8)).toBe("DIGITS");  
 expect(isCharacterType(5)).toBe("DIGITS");  
 expect(isCharacterType(3)).toBe("DIGITS");  
 expect(isCharacterType(1)).toBe("DIGITS");  
 expect(isCharacterType('&')).toBe("SPECIAL");  
 expect(isCharacterType('$')).toBe("SPECIAL");  
 expect(isCharacterType('@')).toBe("SPECIAL");  
})