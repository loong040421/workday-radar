const start = document.getElementById('start');
const end = document.getElementById('end');
const calc = document.getElementById('calc');
const result = document.getElementById('result');

calc.addEventListener('click', () => {
  result.textContent = '你选了：' + start.value + ' 到 ' + end.value;
});