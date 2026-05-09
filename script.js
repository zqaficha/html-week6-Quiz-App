const questions = [
    {
        question : "What is the capital of France?",
        options: ["Berlin", "Madrid", "Paris", "Lisbon"],
        correct: 'Paris',
    },

        {
            question : "Which language runs in a web browser?",
            options: ['Java', 'C', 'Python', 'JavaScript'],
            correct: 'JavaScript',
        },

        {
            question : "What does CSS stand for?",
            options: ['Central Style Sheets', 'Cascading Style Sheets', 'Cascading Simple Sheets', 'Cars SUVs Sailboats'],
            correct: 'Cascading Style Sheets'
        },

        {
            question : "What year was JavaScript launched?",
            options: ['1996', '1995', '1994', 'None of the above'],
            correct: '1995'
        },
]


const container = document.querySelector('.container')



const options = document.querySelector(".options")
const btn = document.getElementById('next-btn')

let currentIndex = 0
let currentScore = 0

const h2 = document.querySelector("h2")

const count = document.getElementById('score')

function renderQuestion(){

    options.innerHTML = ''
    btn.disabled = true

    h2.textContent = questions[currentIndex].question


    for(let i =0; i < questions[currentIndex].options.length; i++){

    // const div = document.createElement("div")
    // div.classList.add("option")

    const radio = document.createElement("input")
    radio.type = 'radio'
    // radio.id = `question-${currentIndex}-${i}`
    radio.name = `question-${currentIndex}`  
    radio.value = questions[currentIndex].options[i]



    radio.addEventListener('click', () => {
        btn.disabled = false

        const labels = [...document.querySelectorAll('label')]

        labels.forEach(l => {
            l.classList.remove('active')
        })



        label.classList.add('active')
    })

    const label = document.createElement('label')
    // label.htmlFor = `question-${currentIndex}-${i}`
    label.textContent = questions[currentIndex].options[i]

    // div.append(radio, label)

    label.append(radio)
    // div.append(label)

    options.append(label) 
}
}    

renderQuestion()


btn.addEventListener('click', () => {

    const chosenOption = document.querySelector('input[type="radio"]:checked')
    
    if(chosenOption === null) return
    

    const chosenValue = chosenOption.value

    if(chosenValue === questions[currentIndex].correct){
        currentScore++

        score.textContent = currentScore
    }

    console.log(currentScore)


    console.log(chosenOption.value)
    currentIndex++


    if(currentIndex < questions.length){
        renderQuestion()
    }else{
        quizComplet()
    }


})


function quizComplet(){
    container.innerHTML = `<h2>Quiz Completed</h2>
    
    <p> you scored ${currentScore} / ${questions.length}</p>

    <button type="button" onclick="location.reload()">Restart Quiz!</button>
    `
}