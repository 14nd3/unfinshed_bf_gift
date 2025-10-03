const story = {
    start: {
        text: "It's a special night! We're celebrateing our 8 months together. Where should we go first?",
        choices: [
            { text: "🍝 Dinner", next: "dinner" },
            { text: "🎬 Movie", next: "movie" },
            { text: "🌳 Walk in the Park", next: "park" },
            { text: "🏠 Stay Home", next: "home" },
            { text: "🌊 Walk by the Beach", next: "beach" },
        ]
    },
// Dinner path
    dinner: {
        text: "We're at a cozy restaurant. What should we order?",
        choices: [
            { text: "Pasta", next: "pasta"},
            { text: "Pizza", next: "pizza"},
            { text: "Butter Chicken", next: "butterchicken"},
            { text: "Sushi", next: "sushi"},
        ]
    },
    movie: {
        text: "We're at the cinema. What genre should we watch?",
        choices: [
            { text: "Comedy", next: "comedy"},
            { text: "Action", next: "action"},
            { text: "Romance", next: "romance"},
            { text: "Horror", next: "horror"},
            { text: "Documentary", next: "documentary"},
        ]
    },
    park: {
        text: "We're walking in the park. What should we do?",
        choices: [
            { text: "Have a picnic with wine", next: "picnic"},
            { text: "Star gaze", next: "stargaze"},
            { text: "Ice cream", next: "icecream"},
            { text: "Stare at the swans", next: "swans"},
        ]
    },
    home: {
        text: "We're staying home. What should we do?",
        choices: [
            { text: "Cook together", next: "cook"},
            { text: "Paint and Sip", next: "paintandsip"},
            { text: "Play board games", next: "boardgames"},
            { text: "Dance", next: "dance"},
            { text: "Cuddle", next: "cuddle"},
        ]
    },
    beach: {
        text: "We're walking by the beach. What should we do?",
        choices: [
            { text: "Collect seashells", next: "seashells"},
            { text: "Watch the sunset", next: "sunset"},
            { text: "Have a bonfire", next: "bonfire"},
            { text:  "Take a walk", next: "walk"},
        ]
    },

    // Dinner branch
    pasta: {
        text: "Romantic spaghetti moment, hehehe!",
        choices: [
            { text: "Get dessert", next: "dessert_after_pasta"},
            { text: "take a long walk", next: "long_walk"},
            { text: "Go home", next: "home_after_pasta"},
        ]
    },
    pizza: {
        text: "We shared a large pizza, so yummy!",
        choices: [
            { text: "Get dessert", next: "dessert_after_pizza"},
            { text: "Go home", next: "home_after_pizza"},
            { text: "Go roller skating", next: "rollerskating"},
        ]
    },
    butterchicken: {
        text: "We had delicious butter chicken, Your favorite so good!",
        choices: [
            { text: "Start yapping", next: "yapping"},
            { text: "Go home", next: "home_after_butterchicken"},
            { text: "Go for ice cream", next: "icecream_pick_flavor"},
        ]
    },
    sushi: {
        text: "We had amazing sushi, so fresh and tasty!",
        choices: [
            { text: "Go partying", next: "partying"},
            { text: "Go home", next: "home_after_sushi"},
        ]
    },

    //Movie branch
    comedy: {
        text: "We wanna get the best laugh which comedy movie should we watch",
        choices: [
            { text: "Shrek", next: "shrek"},
            { text: "Jojo Rabbit", next: "jojo_rabit"},
            { text: "The Hangover", next: "the_hangover"},
        ]
    },
    action: {
        text: "Choose a action thrilling and exciting movie!",
        choices: [
            { text: "Pirates of the Caribbean", next: "priates_of_the_caribbean"},
            { text: "Black Panther", next: "black_panther"},
            { text: "Spider-man", next: "spiderman"},
            { text: "John Wick", next: "john_wick"},
        ]
    },
    romance: {
        text: "Which   romantic movie you think can sway us?",
        choices: [
            { text: "The Notebook", next: "notebook"},
            { text: "Me Before You", next: "me_before_you"},
            { text: "Gone With The Wind", next: "gone_with_the_wind"},
            { text: "Pride and Prejudice", next: "pride_and_prejudice"},
        ]
    },
    horror: {
        text: "We need a movie that will make us scream",
        choices: [
            { text: "The Shinning", next: "the_shinning"},
            { text: "It Follows", next: "it_follows"},
            { text: "Insidious", next: "insidious"},
            { text: "Get Out", next: "get_out"},        
            { text: "A Quiet Place", next: "a_quiet_place"},
        ]
    },
    documentary: {
        text: " An interesting one that puts us at the edge of our seat",
        choices: [
            { text: "The Act of killing", next: "act_of_killing"},
            { text: "The Jinx: The Life and Deaths of Robert Durst", next: "the_jinx"},
            { text: "Wild Wild Country", next: "wild_countrt"},
            { text: "Dont Fk With Cats", next: "dont_fuck_with_cats"},
            { text: "Killer Inside: The Mind of Aaron Hernandez", next: "killer_inside"},
        ]
    },

    // Park branch
    picnic: {
        text: "The picnic was so romantic with wine and cheese!",
        choices: [
            { text: "Eat more", next: "eatmore"},
            { text: "Take pictures", next: "pictures"},
            { text: "Lie down and relax", next: "relax"},
        ]
    },
    stargaze: {
        text: "We saw so many stars, it was magical!",
        choices: [
            { text: "Make a wish", next: "wish"},
            { text: "Talk about our dreams", next: "dreams"},
            { text: "Cuddle", next: "cuddle"},
        ]
    },
    icecream: {
        text: "The ice cream was so delicious, especially the chocolate flavor!",
        choices: [
            { text: "Get another scoop", next: "anotherscoop"},
            { text: "Go for a walk", next: "walk"},
            { text: "Sit and enjoy", next: "enjoy"},
        ]
    },
    swans: {
        text: "The swans were so graceful and beautiful!",
        choices: [
            { text: "Feed the swans", next: "feed"},
            { text: "Take pictures", next: "pictures"},
            { text: "Sit and watch", next: "watch"},
        ]
    },

    // Home branch
    cook: {
        text: "Cooking together was so much fun, we made a great team!",
        choices: [
            { text: "Try a new recipe", next: "newrecipe"},
            { text: "Bake a dessert", next: "dessert"},
            { text: "Make cocktails", next: "cocktails"},                                                                                         
        ]
    },
    paintandsip: {
        text: "Painting and sipping wine was so relaxing and creative!",
        choices: [
            { text: "Paint each other", next: "eachother"},
            { text: "Paint our favorite place",next: "favoriteplace"},
        ]
    },
    boardgames: {
        text: "Playing board games was so competitive and fun!",
        choices: [
            { text: "Play another game", next: "anothergame"},
            { text: "Make up our own game", next: "owngame"},
        ]
    },
    dance: {
        text: "Dancing together was so romantic and fun!",
        choices: [
            { text: "Learn a new dance", next: "newdance"},
            { text: "Slow dance", next: "slowdance"},
            { text: "Dance in the rain", next: "rain"},
        ]
    },
    cuddle: {
        text: "Cuddling was so warm and comforting!",
        choices: [
            { text: "Make out", next: "makeout"},
            { text: "Read a book together", next: "book"},
            { text: "Take a nap", next: "nap"},
        ]
    },

    //Beach branch
    seashells: {
        text: "Collecting seashells was so fun, we found some beautiful ones!",
        choices: [
            { text: "Make a necklace", next: "necklace"},
            { text: "Take pictures", next: "pictures"},
            { text: "Go home", next: "home"},
        ]
    },
    sunset: {
        text: "Watching the sunset was so romantic and beautiful!",
        choices: [
            { text: "Take pictures", next: "pictures"},
            { text: "Go home", next: "home"},
        ]
    },
    bonfire: {
        text: "Having a bonfire was so cozy and fun!",
        choices: [
            { text: "Make s'mores", next: "smores"},
            { text: "Sing songs", next: "songs"},
            { text: "Go home", next: "home"},
        ]
    },
    walk: {
        text: "Taking a walk by the beach was so peaceful and refreshing!",
        choices: [
            { text: "Hold hands", next: "holdhands"},
            { text: "Talk about our future", next: "future"},
            { text: "Go home", next: "home"},
        ]
    },
    // --- Endings ---
    dessert: {
        text: "We had a sweet ending to our dinner with delicious dessert!",
        choices: [
            { text: "Start Over", next: "start" },
        ]
    },
    walk: {
        text: "We had a lovely walk, enjoying each other's company!",
        choices: [
            { text: "Start Over", next: "start" },
        ]
    },
    home: {
        text: "We went home, feeling happy and content after our special night!",
        choices: [
            { text: "Start Over", next: "start" },
        ]
    },
    rollerskating: {
        text: "We had a blast roller skating together, laughing and holding hands!",
        choices: [
            { text: "Start Over", next: "start" },
        ]
    },
    yapping: {
        text: "We had a great time yapping and catching up over dinner!",
        choices: [
            { text: "Start Over", next: "start" },
        ]
    },
    icecream: {
        text: "We enjoyed some delicious ice cream after dinner, a perfect treat!",
        choices: [
            { text: "Start Over", next: "start" },
        ]
    },
    partying: {
        text: "We had an amazing time partying and dancing the night away!",
        choices: [
            { text: "Start Over", next: "start" },
        ]
    },
    snacks: {
        text: "We grabbed some late night snacks, satisfying our cravings!",
        choices: [
            { text: "Start Over", next: "start" },
        ]
    },
    reenact: {
        text: "We had so much fun reenacting our favorite romantic scenes!",
        choices: [
            { text: "Start Over", next: "start" },
        ]
    },
    kiss: {
        text: "We shared a sweet kiss, making the night even more special!",
        choices: [
            { text: "Start Over", next: "start" },
        ]
    },
    hellokitty: {
        text: "We watched a cute Hello Kitty movie, it was adorable!",
        choices: [
            { text: "Start Over", next: "start" },
        ]
    },
    sleep: {
        text: "We went to sleep, dreaming of our wonderful night together!",
        choices: [
            { text: "Start Over", next: "start" },
        ]
    },
    yap: {
        text: "We had an interesting discussion about the documentary, it was thought-provoking!",
        choices: [
            { text: "Start Over", next: "start" },
        ]
    },
    coldcase: {
        text: "We delved into the cold case, trying to piece together the clues!",
        choices: [
            { text: "Start Over", next: "start" },
        ]
    },
    solve: {
        text: "We solved the case together, feeling like detectives!",
        choices: [
            { text: "Start Over", next: "start" },
        ]
    },
    eatmore: {
        text: "We indulged in more food, enjoying every bite of our picnic!",
        choices: [
            { text: "Start Over", next: "start" },
        ]
    },
    pictures: {
        text: "We took beautiful pictures, capturing our special moments!",
        choices: [
            { text: "Start Over", next: "start" },  
        ]
    },
    relax: {
        text: "We lay down and relaxed, enjoying the peacefulness of the park!",
        choices: [
            { text: "Start Over", next: "start" },
        ]
    },
    wish: {
        text: "We made wishes upon the stars, dreaming of our future together!",
        choices: [
            { text: "Start Over", next: "start" },
        ]
    },
    dreams: {
        text: "We talked about our dreams and aspirations, feeling inspired!",
        choices: [
            { text: "Start Over", next: "start" },
        ]
    },
    cuddle: {
        text: "We cuddled under the stars, feeling warm and loved!",
        choices: [
            { text: "Start Over", next: "start" },
        ]
    },
    anotherscoop: {
        text: "We got another scoop of ice cream, it was so delicious!",
        choices: [
            { text: "Start Over", next: "start" },
        ]
    },
    walk: {
        text: "We took a lovely walk, enjoying the cool evening breeze!",
        choices: [
            { text: "Start Over", next: "start" },
        ]
    },
    enjoy: {
        text: "We sat and enjoyed our ice cream, savoring every bite!",
        choices: [
            { text: "Start Over", next: "start" },
        ]
    },
    feed: {
        text: "We fed the swans, watching them gracefully glide on the water!",
        choices: [      
            { text: "Start Over", next: "start" },
        ]
    },
    pictures: {
        text: "We took beautiful pictures of the swans, capturing their elegance!",
        choices: [
            { text: "Start Over", next: "start" },
        ]
    },
    watch: {
        text: "We sat and watched the swans, feeling peaceful and content!",
        choices: [
            { text: "Start Over", next: "start" },
        ]
    },
    newrecipe: {
        text: "We tried a new recipe, it turned out delicious!",
        choices: [
            { text: "Start Over", next: "start" },
        ]
    },
    dessert: {
        text: "We baked a delicious dessert together, it was so sweet!",
        choices: [
            { text: "Start Over", next: "start" },
        ]
    },
    cocktails: {
        text: "We made tasty cocktails, cheers to us!",
        choices: [
            { text: "Start Over", next: "start" },
        ]
    },
    eachother: {
        text: "We painted each other, it was so fun and creative!",
        choices: [
            { text: "Start Over", next: "start" },
        ]
    },
    favoriteplace: {
        text: "We painted our favorite place, it brought back great memories!",
        choices: [
            { text: "Start Over", next: "start" },
        ]
    },
    anothergame: {
        text: "We played another game, it was so competitive and fun!",
        choices: [
            { text: "Start Over", next: "start" },
        ]
    },
    owngame: {
        text: "We made up our own game, it was so creative and hilarious!",
        choices: [
            { text: "Start Over", next: "start" },
        ]
    },
    newdance: {
        text: "We learned a new dance, it was so energetic and fun!",
        choices: [
            { text: "Start Over", next: "start" },
        ]
    },
    slowdance: {
        text: "We slow danced, it was so romantic and intimate!",
        choices: [
            { text: "Start Over", next: "start" },
        ]
    },
    rain: {
        text: "We danced in the rain, it was so spontaneous and fun!",  
        choices: [
            { text: "Start Over", next: "start" },
        ]
    },
    makeout: {
        text: "We made out, it was so passionate and exciting!",
        choices: [
            { text: "Start Over", next: "start" },
        ]
    },
    book: {
        text: "We read a book together, it was so cozy and relaxing!",
        choices: [
            { text: "Start Over", next: "start" },
        ]
    },
    nap: {
        text: "We took a nap, it was so restful and rejuvenating!", 
        choices: [
            { text: "Start Over", next: "start" },
        ]
    },
    necklace: {
        text: "We made a beautiful seashell necklace, it was so creative!",
        choices: [
            { text: "Start Over", next: "start" },
        ]
    },
    pictures: {
        text: "We took stunning pictures of our seashell collection!",
        choices: [
            { text: "Start Over", next: "start" },
        ]   
    },
    home: {
        text: "We went home, feeling happy and content after our special night!",
        choices: [
            { text: "Start Over", next: "start" },
        ]
    },
    smores: {
        text: "We made delicious s'mores, it was so fun and tasty!",
        choices: [
            { text: "Start Over", next: "start" },
        ]
    },
    songs: {
        text: "We sang our favorite songs around the bonfire, it was so lively and fun!",
        choices: [
            { text: "Start Over", next: "start" },
        ]
    },
    holdhands: {
        text: "We held hands during our walk, it was so sweet and romantic!",
        choices: [
            { text: "Start Over", next: "start" },
        ]
    },
};
const storyElement = document.getElementById("story");
const choicesElement = document.getElementById("choices");
const introElement = document.getElementById("intro");
const gameElement = document.getElementById("game");
const beginBtn = document.getElementById("beginBtn");

beginBtn.addEventListener("click", () =>{
    introElement.style.display = "none"; // hide intro
    gameElement.style.display = "block"; // show game
    startStory("start");
});

function startStory(node) {
    storyElement.innerHTML = story[node].text;
    choicesElement.innerHTML = "";

    if (!story[node].choices || story[node].choices.length ===0) {
        // Ending reached → show restart button
        const restartBtn = document.createElement("button");
        restartBtn.textContent = "🔄 Restart Adventure";
        restartBtn.className = "choices";
        restartBtn.onclick = () => startStory("start"),
        choicesElement.appendChild(restartBtn);
    } else {
        story[node].choices.forEach(choice => {
            const button = document.createElement("button");
            button.textContent = choice.text;
            button.className = "choice";
            button.onclick = () => startStory(choice.next);
            choicesElement.appendChild(button);
        });
    }
}