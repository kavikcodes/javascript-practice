import { findLetterVowels } from "./vowel-consonant";


test("VOWEL", () => {
 expect(findLetterVowels('a')).toBe('VOWEL');
 expect(findLetterVowels('e')).toBe('VOWEL');
 expect(findLetterVowels('u')).toBe('VOWEL');
 expect(findLetterVowels('i')).toBe('VOWEL');
 expect(findLetterVowels('o')).toBe('VOWEL');
 expect(findLetterVowels('A')).toBe('VOWEL');
 expect(findLetterVowels('out')).toBe('VOWEL');
 expect(findLetterVowels('APPLE')).toBe('VOWEL');
 expect(findLetterVowels('E')).toBe('VOWEL');
 expect(findLetterVowels('U')).toBe('VOWEL');
 expect(findLetterVowels('I')).toBe('VOWEL');
 expect(findLetterVowels('O')).toBe('VOWEL');
});

test("CONSONANT", () => {
 expect(findLetterVowels('s')).toBe('CONSONANT');
 expect(findLetterVowels('r')).toBe('CONSONANT');
 expect(findLetterVowels('s')).toBe('CONSONANT');
 expect(findLetterVowels('t')).toBe('CONSONANT');
 expect(findLetterVowels('w')).toBe('CONSONANT');
});

test("ERROR", () => {
 expect(()=> findLetterVowels('10')).toThrow(TypeError);  
 expect(()=> findLetterVowels(90)).toThrow(TypeError);  
 expect(()=> findLetterVowels(9920)).toThrow(TypeError);  
 expect(()=> findLetterVowels(null)).toThrow(TypeError);  
 expect(()=> findLetterVowels("   ")).toThrow(TypeError);  
 expect(()=> findLetterVowels("")).toThrow(TypeError);  
})