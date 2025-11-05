
// traversing the DOM

const btns = document.querySelectorAll('.question-btn');

btns.forEach(function(btn){
   btn.addEventListener('click', function(e){

    const currentQuestion = e.currentTarget.parentElement.parentElement;

    // close all other open questions

    btns.forEach(function(item){
        const question = item.parentElement.parentElement;

        if(question !== currentQuestion){
            question.classList.remove('show-text');
        }
    });

    // toggle the current question
    
    currentQuestion.classList.toggle('show-text');
    
   });
});

// using selectors inside the element

// const questions = document.querySelectorAll('.question');

// questions.forEach(function(question){
//     const btn = question.querySelector('.question-btn');
//     btn.addEventListener('click', function(){

//         questions.forEach(function(item){
//            if(item !== question){
//             item.classList.remove('show-text');
//            }
//         })
//         question.classList.toggle('show-text');
//     });
// });





