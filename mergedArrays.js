// Link do Exercicio: https://www.codewars.com/kata/573f5c61e7752709df0005d2

function mergeArrays(a, b) {
  const mergedArray = a.concat(b)
  mergedArray.sort((num1, num2) => num1 - num2);
  const noRepeat = [...new Set(mergedArray)]
  return noRepeat
          
}