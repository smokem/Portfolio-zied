const quizAnswers = {
    q1: 'a',
    q2: 'b',
    q3: 'b',
    q4: 'c',
    q5: 'b',
    q6: 'b',
    q7: 'b',
    q8: 'b',
    q9: 'b',
    q10: 'b',
    q11: 'b',
    q12: 'b'
};

const questionTexts = {
    q1: "Que signifie HTML ?",
    q2: "Quelle balise HTML est utilisée pour créer un lien hypertexte ?",
    q3: "Quelle propriété CSS est utilisée pour changer la couleur du texte ?",
    q4: "Quel est le bon endroit pour insérer du code JavaScript dans un document HTML ?",
    q5: "Comment déclare-t-on une variable en JavaScript (ES6+) ?",
    q6: "Quelle méthode JavaScript est utilisée pour sélectionner un élément par son ID ?",
    q7: "Quelle propriété CSS est utilisée pour créer un espace entre le contenu et la bordure ?",
    q8: "Quel protocole est utilisé pour transférer des pages web ?",
    q9: "Quelle balise HTML5 est utilisée pour définir une section de navigation ?",
    q10: "Quel système de gestion de versions est le plus populaire ?",
    q11: "Quelle méthode JavaScript permet d'ajouter un élément à la fin d'un tableau ?",
    q12: "Quel attribut HTML est utilisé pour spécifier un texte alternatif pour une image ?"
};

const correctAnswerTexts = {
    q1: "Hyper Text Markup Language",
    q2: "<a>",
    q3: "color",
    q4: "Les deux sont corrects",
    q5: "let myVar;",
    q6: "getElementById(id)",
    q7: "padding",
    q8: "HTTP/HTTPS",
    q9: "<nav>",
    q10: "Git",
    q11: "push()",
    q12: "alt"
};

document.getElementById('quizForm').addEventListener('submit', function (e) {
    e.preventDefault();

    let score = 0;
    const totalQuestions = Object.keys(quizAnswers).length;
    const userAnswers = {};

    for (let question in quizAnswers) {
        const selectedAnswer = document.querySelector(`input[name="${question}"]:checked`);
        if (selectedAnswer) {
            userAnswers[question] = selectedAnswer.value;
            if (selectedAnswer.value === quizAnswers[question]) {
                score++;
            }
        } else {
            userAnswers[question] = null;
        }
    }

    const percentage = Math.round((score / totalQuestions) * 100);

    displayResults(score, totalQuestions, percentage, userAnswers);

    document.getElementById('quizResult').scrollIntoView({ behavior: 'smooth' });
});

function displayResults(score, total, percentage, userAnswers) {
    const resultDiv = document.getElementById('quizResult');
    const scoreDisplay = document.getElementById('scoreDisplay');
    const resultMessage = document.getElementById('resultMessage');
    const correctAnswersDiv = document.getElementById('correctAnswers');

    resultDiv.style.display = 'block';

    scoreDisplay.textContent = `${score}/${total}`;

    let message = '';
    if (percentage >= 90) {
        message = '🎉 Excellent ! Vous maîtrisez parfaitement le développement web !';
    } else if (percentage >= 70) {
        message = '👏 Très bien ! Vous avez de bonnes connaissances en développement web.';
    } else if (percentage >= 50) {
        message = '👍 Pas mal ! Continuez à apprendre et à pratiquer.';
    } else {
        message = '💪 Continuez vos efforts ! Le développement web demande de la pratique.';
    }
    resultMessage.textContent = message;

    let answersHTML = '<h3>Réponses Correctes :</h3>';
    for (let question in quizAnswers) {
        const isCorrect = userAnswers[question] === quizAnswers[question];
        const icon = isCorrect ? '✓' : '✗';
        const colorClass = isCorrect ? 'answer-correct' : 'answer-incorrect';

        answersHTML += `
            <div class="answer-item">
                <p class="answer-question">
                    <span class="${colorClass}">${icon}</span> ${questionTexts[question]}
                </p>
                <p class="answer-correct">Réponse correcte : ${correctAnswerTexts[question]}</p>
            </div>
        `;
    }
    correctAnswersDiv.innerHTML = answersHTML;

    document.getElementById('quizForm').style.display = 'none';
}

document.addEventListener('DOMContentLoaded', function () {
    const progressBars = document.querySelectorAll('.progress-fill');
    progressBars.forEach(bar => {
        const width = bar.style.width;
        bar.style.width = '0';
        setTimeout(() => {
            bar.style.width = width;
        }, 100);
    });
});
