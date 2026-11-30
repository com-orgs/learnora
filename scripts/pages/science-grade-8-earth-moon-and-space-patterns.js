(function(){
"use strict";
const answers={
q1:{correct:"b",correctText:"B. Earth's rotation on its axis",explanation:"Earth rotates once in about 24 hours. The side facing the Sun has daylight."},
q2:{correct:"a",correctText:"A. Earth's axis is tilted as Earth orbits the Sun",explanation:"Earth's axial tilt changes sunlight angle and day length as Earth orbits the Sun."},
q3:{correct:"c",correctText:"C. We see different portions of its sunlit half as it orbits Earth",explanation:"The Moon reflects sunlight; as it orbits Earth, we see different portions of its illuminated half."},
q4:{correct:"c",correctText:"C. Earth between Sun and Moon",explanation:"A lunar eclipse occurs when Earth is between the Sun and Moon and Earth's shadow falls on the Moon."},
q5:{correct:"b",correctText:"B. The Sun's intense light can damage the eyes",explanation:"The Sun's intense light can permanently damage the eyes. Use certified solar viewers or safe indirect projection."}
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
scoreMessage.textContent=score===total?"Excellent! Perfect score.":score>=4?"Great work! You understand this topic very well.":score>=3?"Good effort! Review the explanations and try again.":"Keep practising! Review the lesson and try again.";
result.style.display="block";
});
retakeButton.addEventListener("click",function(){
form.reset();form.querySelectorAll(".quiz-feedback").forEach(function(feedback){feedback.hidden=true;feedback.textContent="";feedback.className="quiz-feedback";});
scoreNumber.textContent="0 / 5";scoreMessage.textContent="";scoreDetail.textContent="0% correct · 0 of 5 questions answered.";progressFill.style.width="0%";result.style.display="none";
});
const printButton=document.getElementById("print");
if(printButton)printButton.addEventListener("click",function(){window.print();});
})();
