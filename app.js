const start = document.getElementById('start');
const end = document.getElementById('end');
const calc = document.getElementById('calc');
const result = document.getElementById('result');

calc.addEventListener('click', () => {
  if (start.value === '' || end.value === ''){
    result.textContent = '请先把两个日期都选上';
    return;
  }
  const s =new Date(start.value);
  const e =new Date(end.value);

  if (s > e) {
    result.textContent = '开始日期不能晚于结束日期';
    return;
  }

  let days = 0;
  let workdays = 0;

  for(let d = s; d <=e; d.setDate(d.getDate() + 1)) {
    days++;
    const w =d.getDay();
    if(w !== 0 && w !== 6){
      workdays++;
    }
  }
  result.textContent = '共 ' + days +' 天，其中工作日 ' +workdays + ' 天';
});
