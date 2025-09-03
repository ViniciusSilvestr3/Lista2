// Link do Exercicio www.codewars.com/kata/54edbc7200b811e956000556

function countSheeps(sheep) {

  let count = 0
  sheep.forEach((element) =>{
    if(element === true){
    count++
  } 
  } )
  return count 
}