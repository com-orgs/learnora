(function(){
"use strict";
const answers={
q1:{correct:"b",correctText:"B. To keep the main idea in your own words, much shorter",explanation:"A summary keeps the main idea and key details, leaves out minor detail, and adds nothing new."},
q2:{correct:"c",correctText:"C. About 50 words",explanation:"A summary is roughly a quarter of the original — 50 words from 200."},
q3:{correct:"c",correctText:"C. The main idea, in your own words",explanation:"The main idea is the point; a single detail is too narrow and an opinion is not in the text."},
q4:{correct:"b",correctText:"B. False",explanation:"That is still copying. Put the original aside and write the idea from memory with a new sentence structure."},
q5:{correct:"b",correctText:"B. Step 2",explanation:"“The best place in town” is the writer's opinion, not an idea from the passage — opinions do not belong in a summary."}
};
const form=document.getElementById("quiz-form"),result=document.getElementById("quiz-result");
const scoreNumber=document.getElementById("score-number"),scoreMessage=document.getElementById("score-message"),scoreDetail=document.getElementById("score-detail"),progressFill=document.getElementById("progress-fill"),retakeButton=document.getElementById("retake-quiz"),printButton=document.getElementById("print-worksheet");
if(form&&result&&scoreNumber&&scoreMessage&&scoreDetail&&progressFill&&retakeButton){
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
scoreMessage.textContent=score===total?"Excellent! Perfect score.":score>=4?"Great work! Review the explanations to strengthen your skills.":score>=3?"Good effort! Review the lesson and try again.":"Keep practising! Work through the examples and try again.";
result.style.display="block";
});
retakeButton.addEventListener("click",function(){
form.reset();form.querySelectorAll(".quiz-feedback").forEach(function(feedback){feedback.hidden=true;feedback.textContent="";feedback.className="quiz-feedback";});
scoreNumber.textContent="0 / 5";scoreMessage.textContent="";scoreDetail.textContent="0% correct · 0 of 5 questions answered.";progressFill.style.width="0%";result.style.display="none";
});
}
if(printButton){printButton.addEventListener("click",function(){window.print();});}
})();
