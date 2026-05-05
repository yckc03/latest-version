let idx=0;
let answers=[];

function startExam(){
  document.getElementById("quiz").style.display="block";
  loadQ();
}

function loadQ(){
  let q=QUESTIONS[idx];
  document.getElementById("question").innerText=q.q;
  let html="";
  q.o.forEach((o,i)=>{
    html+=`<button onclick="select(${i})">${o}</button><br>`;
  });
  document.getElementById("options").innerHTML=html;
}

function select(i){
  answers[idx]=i;
}

function next(){
  idx++;
  if(idx<QUESTIONS.length){
    loadQ();
  } else {
    alert("Bitti");
  }
}
