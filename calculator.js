function addValue(value){
    const inputElement = document.querySelector('.input');
    inputElement.value += value;
}
function calculate(){
    const inputElement = document.querySelector('.input');
    const solutionElement = document.querySelector('.solution');

    let answer = eval(inputElement.value);

    document.querySelector('.solution').innerHTML = `${answer}`;
    inputElement.value = '';
}
function clearInput (){
    const inputElement = document.querySelector('.input');
    const solutionElement = document.querySelector('.solution');

    inputElement.value = '';
    solutionElement.textContent ='';
}