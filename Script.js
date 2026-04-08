// QUIZ DATA
let questions = [
    {
        q: "What does HTML stand for?",
        a: ["Hyper Text Markup Language", "High Tech Machine Learning", "Home Tool Markup Language"],
        correct: 0
    },
    {
        q: "Which language is used for styling?",
        a: ["HTML", "CSS", "Python"],
        correct: 1
    }
];

let currentQ = 0;

function loadQuestion() {
    let q = questions[currentQ];
    document.getElementById("question").innerText = q.q;

    let answersDiv = document.getElementById("answers");
    answersDiv.innerHTML = "";

    q.a.forEach((ans, index) => {
        let btn = document.createElement("button");
        btn.innerText = ans;

        btn.onclick = function() {
            if (index === q.correct) {
                alert("Correct!");
            } else {
                alert("Wrong!");
            }
        };

        answersDiv.appendChild(btn);
    });
}

function nextQuestion() {
    currentQ = (currentQ + 1) % questions.length;
    loadQuestion();
}

loadQuestion();


// CAROUSEL
let images = [
    "https://via.placeholder.com/300/ff7eb3",
    "https://via.placeholder.com/300/4facfe",
    "https://via.placeholder.com/300/43e97b"
];

let index = 0;

function showImage() {
    document.getElementById("carouselImage").src = images[index];
}

function nextImage() {
    index = (index + 1) % images.length;
    showImage();
}

function prevImage() {
    index = (index - 1 + images.length) % images.length;
    showImage();
}


// API FETCH (JOKE)
async function getJoke() {
    let res = await fetch("https://official-joke-api.appspot.com/random_joke");
    let data = await res.json();

    document.getElementById("joke").innerText =
        data.setup + " 😂 " + data.punchline;
      }
