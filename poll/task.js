const xhr = new XMLHttpRequest();
let question =  document.querySelector('.poll__title')
let pollAnswers=document.querySelector('.poll__answers')

xhr.addEventListener('readystatechange', (e) => {
    if (xhr.readyState ===xhr.DONE) {
        let responseData = JSON.parse(xhr.responseText)['data'];
        let responseId = JSON.parse(xhr.responseText)['id'];
        question.textContent=responseData['title'];
        for (let idx in responseData['answers']) {
            let answerButton = document.createElement('button');
            answerButton.classList.add('poll__answer');
            answerButton.textContent=responseData['answers'][idx];
            pollAnswers.append(answerButton);
            answerButton.addEventListener('click', (e) => {
                alert('Спасибо, ваш голос засчитан!');
                pollAnswers.classList.remove('poll__answers_active')
                const xhrp = new XMLHttpRequest();
                xhrp.addEventListener('readystatechange', () => {
                    if (xhrp.readyState ===4) {
                        let stat = (JSON.parse(xhrp.responseText))['stat'];
                            let totalVotes=0
                            for (let el of stat) {
                                totalVotes = totalVotes + Number(el.votes)
                            }
                            for (let statAnswer of stat) {
                                pollAnswers.insertAdjacentHTML('beforeend', `
                                    <div class="poll__title" id="poll__title">${statAnswer.answer}: ${(statAnswer.votes / totalVotes * 100).toFixed(2)}%</div>`)
                            }
                    }
                })
                xhrp.open( 'POST', 'https://students.netoservices.ru/nestjs-backend/poll' );
                xhrp.setRequestHeader( 'Content-type', 'application/x-www-form-urlencoded' );
                xhrp.send(`vote=${responseId}&answer=${idx}`);
                let btnAnswers = document.querySelectorAll('.poll__answer')
                btnAnswers.forEach((el) => {
                    el.remove()
                })
            })
        }        
    }
    
})
xhr.open('GET', 'https://students.netoservices.ru/nestjs-backend/poll');
xhr.send();




