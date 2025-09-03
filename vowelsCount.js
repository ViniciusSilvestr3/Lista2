// Link do Exercicio: https://www.codewars.com/kata/54ff3102c1bad923760001f3
function getCount(str) {
    const vowels = "aeiou"
    let vowelsCount = 0
  for (let caractere of str ){
    if(vowels.includes(caractere)){
      vowelsCount++
    }
  }
      
      
  return vowelsCount;
}