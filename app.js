let data={finance:[],goals:[],debts:[]};

function tab(id){
document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
document.getElementById(id).classList.add('active');
}

function addFinance(type){
data.finance.push({type,amount:+prompt('Сумма'),note:prompt('Описание')});
render();
}

function addGoal(){
data.goals.push({title:prompt('Цель'),target:+prompt('Сумма'),saved:0});
render();
}

function addDebt(){
data.debts.push({name:prompt('Имя'),total:+prompt('Долг'),paid:0});
render();
}

function render(){
let income=0,expense=0;
data.finance.forEach(f=>{if(f.type==='income')income+=f.amount;else expense+=f.amount;});
document.getElementById('income').innerText='Доход '+income;
document.getElementById('expense').innerText='Расход '+expense;
document.getElementById('balance').innerText='Баланс '+(income-expense);
}

function exportData(){
const blob=new Blob([JSON.stringify(data)],{type:'application/json'});
const a=document.createElement('a');
a.href=URL.createObjectURL(blob);
a.download='backup.json';
a.click();
}

function importData(e){
const r=new FileReader();
r.onload=()=>{data=JSON.parse(r.result);render();}
r.readAsText(e.target.files[0]);
}

render();