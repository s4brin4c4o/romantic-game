const storyElement = document.getElementById('story');
const choicesElement = document.getElementById('choices');
const secretMessage = document.getElementById('secretMessage');

const story = {
    start: {
        text: "Welcome, my love! Ready for a romantic adventure?",
        choices: [
            { text: "Yes! 💖", next: "firstChoice" },
            { text: "Maybe later...", next: "endSoft" }
        ]
    },
    firstChoice: {
        text: "Let's choose a special date activity! What should we do?",
        choices: [
            { text: "Cozy movie night 🍿", next: "movieNight" },
            { text: "Picnic in the park 🧺", next: "picnic" }
        ]
    },
    movieNight: {
        text: "Romantic movies + snacks = perfect night 😍",
        choices: [
            { text: "Show secret message 💌", next: "showSecret1" },
            { text: "Next", next: "romanticMovie" }
        ]
    },
    picnic: {
        text: "Picnic time! Sunshine, snacks, and smiles 🌞❤️",
        choices: [
            { text: "Show secret message 💌", next: "showSecret2" },
            { text: "Next", next: "sweetPicnic" }
        ]
    },
    romanticMovie: {
        text: "I love sharing these cozy moments with you 💕",
        choices: [
            { text: "I love you too 💖", next: "endHappy" },
            { text: "Take a quiz about us 📝", next: "quizStart" }
        ]
    },
    sweetPicnic: {
        text: "Every picnic is special because it's with you 🍓🥪",
        choices: [
            { text: "I feel the same 💕", next: "endHappy" },
            { text: "Take a quiz about us 📝", next: "quizStart" }
        ]
    },
    endSoft: {
        text: "That's okay! We have plenty of adventures ahead 🌸",
        choices: [
            { text: "Promise ❤️", next: "endHappy" }
        ]
    },
    endHappy: {
        text: "Thank you for playing, my love! Every moment with you is magical 💖",
        choices: []
    },
    showSecret1: {
        text: "Romantic movies + snacks = perfect night 😍",
        secret: "You're my favorite person in the whole world 😘",
        choices: [
            { text: "Back", next: "movieNight" }
        ]
    },
    showSecret2: {
        text: "Picnic time! Sunshine, snacks, and smiles 🌞❤️",
        secret: "I can't wait for all our future adventures together 💌",
        choices: [
            { text: "Back", next: "picnic" }
        ]
    },
    // Quiz section
    quizStart: {
        text: "Let's test your memory about us! Answer these questions 💕",
        choices: [
            { text: "Start Quiz", next: "quizQ1" }
        ]
    },
    quizQ1: {
        text: "Question 1: Where did we have our first date? 🌹",
        choices: [
            { text: "At the park", next: "quizQ1Correct" },
            { text: "At a restaurant", next: "quizQ1Wrong" }
        ]
    },
    quizQ1Correct: {
        text: "Correct! 🥰 You remember everything about us!",
        secret: "Here's a secret: I still remember that day like it was yesterday 💖",
        choices: [
            { text: "Next Question", next: "quizQ2" }
        ]
    },
    quizQ1Wrong: {
        text: "Oops! Not quite, but it's okay 😘",
        choices: [
            { text: "Next Question", next: "quizQ2" }
        ]
    },
    quizQ2: {
        text: "Question 2: What's my favorite snack? 🍫",
        choices: [
            { text: "Chocolate", next: "quizQ2Correct" },
            { text: "Chips", next: "quizQ2Wrong" }
        ]
    },
    quizQ2Correct: {
        text: "Yay! Correct 😄",
        secret: "You always know what makes me smile 💌",
        choices: [
            { text: "Next Question", next: "quizEnd" }
        ]
    },
    quizQ2Wrong: {
        text: "Not this time 😅",
        choices: [
            { text: "Next Question", next: "quizEnd" }
        ]
    },
    quizEnd: {
        text: "You finished the quiz! 💖 Every answer is special because it's about us.",
        choices: [
            { text: "Finish Adventure", next: "endHappy" }
        ]
    }
};

function showScene(scene) {
    const current = story[scene];
    storyElement.innerText = current.text;

    // Clear previous choices
    choicesElement.innerHTML = '';

    // Hide secret message
    secretMessage.classList.add('hidden');

    if (current.secret) {
        secretMessage.innerText = current.secret;
        secretMessage.classList.remove('hidden');
    }

    current.choices.forEach(choice => {
        const button = document.createElement('button');
        button.innerText = choice.text;
        button.onclick = () => showScene(choice.next);
        choicesElement.appendChild(button);
    });
}

// Start the game
showScene('start');

// Floating hearts animation
function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.innerText = '💖';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = 4 + Math.random() * 3 + 's';
    heart.style.fontSize = 20 + Math.random() * 30 + 'px';
    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 7000);
}

// Generate hearts continuously
setInterval(createHeart, 500);