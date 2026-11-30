(function(){
"use strict";
const answers={
q1:{correct:"a",correctText:"A. Food is physically broken into smaller pieces",explanation:"Mechanical digestion physically breaks food into smaller pieces, such as when teeth chew."},
q2:{correct:"c",correctText:"C. Small intestine",explanation:"Most absorption of digested nutrients takes place through the wall of the small intestine, which has many villi."},
q3:{correct:"b",correctText:"B. It carries blood away from the heart",explanation:"Arteries are defined by the direction blood travels. The pulmonary artery carries oxygen-poor blood to the lungs."},
q4:{correct:"d",correctText:"D. Red blood cells",explanation:"Red blood cells contain haemoglobin, which carries most oxygen in the blood."},
q5:{correct:"c",correctText:"C. Digestion makes small nutrients that blood transports to cells",explanation:"The digestive system breaks food down and the circulatory system carries absorbed nutrients to body cells."}
};
const form=document.getElementById("quiz-form"),result=document.getElementById("quiz-result");
const scoreNumber=document.getElementById("score-number"),scoreMessage=document.getElementById("score-message"),scoreDetail=document.getElementById("score-detail"),progressFill=document.getElementById("progress-fill"),retakeButton=document.getElementById("retake-quiz");
if(!form||!result||!scoreNumber||!scoreMessage||!scoreDetail||!progressFill||!retakeButton){console.error("Quiz could not start: required element missing.");return;}
form.addEventListener("submit",function(event){
event.preventDefault();let score=0,answered=0;
Object.keys(answers).forEach(function(name){
const item=answers[name],question=form.querySelector('[data-question="'+name+'"]'),selected=form.querySelector('input[name="'+name+'"]:checked'),feedback=question&&question.querySelector(".quiz-feedback");
if(!feedback)return;feedback.hidden=false;feedback.className="quiz-feedback";
if(!selected){feedback.classList.add("unanswered");feedback.textContent="Not answered. Correct answer: "+item.correctText+". "+item.explanation;return;}
answered++;if(selected.value===item.correct){score++;feedback.classList.add("correct");feedback.textContent="Correct! "+item.explanation;}
else{feedback.classList.add("incorrect");feedback.textContent="Incorrect. Correct answer: "+item.correctText+". "+item.explanation;}
});
const total=Object.keys(answers).length,percent=Math.round(score/total*100);
scoreNumber.textContent=score+" / "+total;scoreDetail.textContent=percent+"% correct · "+answered+" of "+total+" questions answered.";progressFill.style.width=percent+"%";
scoreMessage.textContent=score===total?"Excellent! Perfect score.":score>=4?"Great work! Review any missed explanation.":score>=3?"Good effort! Review the lesson and try again.":"Keep practising! Revisit the examples and try again.";
result.style.display="block";result.scrollIntoView({behavior:"smooth",block:"nearest"});
});
retakeButton.addEventListener("click",function(){
form.reset();form.querySelectorAll(".quiz-feedback").forEach(function(feedback){feedback.hidden=true;feedback.textContent="";feedback.className="quiz-feedback";});
scoreNumber.textContent="0 / 5";scoreMessage.textContent="";scoreDetail.textContent="0% correct · 0 of 5 questions answered.";progressFill.style.width="0%";result.style.display="none";
});
const printButton=document.getElementById("print-worksheet");if(printButton)printButton.addEventListener("click",function(){window.print();});
})();
