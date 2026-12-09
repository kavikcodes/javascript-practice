import { electricityBill } from "./electricity-bill"

 
 test('UNIT BILLS', () => {
  expect(electricityBill(50)).toBe("75.00");  
  expect(electricityBill(150)).toBe("275.00");  
 })

  test("ERROR", ()=> {
   expect(()=> electricityBill(Infinity)).toThrow(RangeError);  
   expect(()=> electricityBill(NaN)).toThrow(RangeError);  
   expect(()=> electricityBill(-1)).toThrow(TypeError);  
   expect(()=> electricityBill("12")).toThrow(TypeError);  
  })