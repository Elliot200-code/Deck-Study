

function generateRandomInt(minNum, maxNum)
{
    return Math.floor(Math.random() * ((maxNum - minNum) + 1)) + minNum
}

function fisherShuffleList(inputList)
{
    let returnList = inputList
    for (let c = 0; c < returnList.length; c++)
    {
        const randNum = generateRandomInt(0,returnList.length - 1)
        const temp = returnList[c]
        returnList[c] = returnList[randNum]
        returnList[randNum] = temp
    }
    return returnList
}


const cardsList = retrieveCardData()

//[{term:"2", definition:"What's 1+1?"}]

let questionIsTerm
if (getSettings().guessingTerm === true)
{
    questionIsTerm = true
}
else
{
    questionIsTerm = false
}
console.log(questionIsTerm)


let termSide = questionIsTerm;
let currentCardIDX = 0;
let cardsNotDiscarded = [];

console.log("UPDATED")

function addContentToCard ()
{

    const card = cardsList[cardsNotDiscarded[currentCardIDX]];
    
    console.log("Content has been attempted to be added to the card.")

    if (termSide && card)
    {
        changeFlashcardText(card.term);
    }
    else if(card){
        changeFlashcardText(card.definition);

    }
    else
    {
        console.warn("The element of index " + currentCardIDX + " does not exist");
    }
}


function fillCardsNotDiscarded()
{
    cardsNotDiscarded = []
    for (let i = 0; i < cardsList.length; i++)
    {
        cardsNotDiscarded.push(i);
    }

    if (getSettings().shuffle)
    {
        cardsNotDiscarded = fisherShuffleList(cardsNotDiscarded)
    }
    console.log("Shuffling: "+getSettings().shuffle)
    console.log(cardsNotDiscarded)

}



function onFlip()
{
    termSide = !termSide;
    addContentToCard();

}

function reachEnd()
{
    changeFlashcardText("You have reached the end of this deck.")
    changeButtons()
}


function nextCard()
{
    document.getElementById("lockInText").value = ""
    console.log(currentCardIDX)
 /*   do 
    {
        currentCardIDX += 1;
        if (currentCardIDX > cardsList.length)
        {
            reachEnd()
            break;
        }

    } while (!(cardsNotDiscarded.includes(currentCardIDX)));
*/
    console.log(cardsNotDiscarded)

    termSide = questionIsTerm;
    addContentToCard();
}


function correctAnswer()
{
    
    let idxOfSplice = cardsNotDiscarded.indexOf(cardsNotDiscarded[currentCardIDX]);


    if (idxOfSplice > -1)
    {
        cardsNotDiscarded.splice(idxOfSplice,1);
    }
    else
    {

        console.warn("The card you are trying to splice does not exist." + idxOfSplice)
    }

    if (currentCardIDX < cardsNotDiscarded.length)
    {
        nextCard();
    }
    else
    {
        reachEnd()
    }

}

function wrongAnswer()
{   
    currentCardIDX += 1
    console.log("ButtonCLicked")
    if (currentCardIDX < cardsNotDiscarded.length)
    {
        nextCard();
    }
    else
    {
        reachEnd()
    }}


function changeButtons()
{
    let secondaryButtonContainer = document.getElementById("secondaryButtonContainer");

    if (secondaryButtonContainer)
    {
        secondaryButtonContainer.style.display = "flex"
    }

    let primaryButtonContainer = document.getElementById("buttonContainer");

    if (primaryButtonContainer)
    {
        primaryButtonContainer.style.display = "none"
    }

    let redoBtn = document.getElementById("redoBtn");

    if (redoBtn && cardsNotDiscarded.length <= 0)
    {
        redoBtn.style.display = "none"
    }
}


function restartButtons()
{
    let secondaryButtonContainer = document.getElementById("secondaryButtonContainer");

    if (secondaryButtonContainer)
    {
        secondaryButtonContainer.style.display = "none"
    }

    let primaryButtonContainer = document.getElementById("buttonContainer");

    if (primaryButtonContainer)
    {
        primaryButtonContainer.style.display = "flex"
    }
}


function redo()
{
    termSide = questionIsTerm
    console.log("HALLO")
    restartButtons()
    currentCardIDX = 0
    addContentToCard()
}

function changeFlashcardText(inputText)
{
    const flashcardDiv = document.getElementById("flashcardDiv");
    if (flashcardDiv)
    {
        flashcardDiv.innerHTML = inputText;
    }
}

function addButtonEventListeners()
{
    let flipButtonOBJ = document.getElementById("flipBtn");
    if (flipButtonOBJ)
    {
        flipButtonOBJ.addEventListener("click", onFlip);
    }
    else
    {
        console.warn("Flip Button does not exist yet.");
    }

    let correctButtonOBJ = document.getElementById("correctBtn");
    if (correctButtonOBJ)
    {
        correctButtonOBJ.addEventListener("click", correctAnswer);
    }
    else
    {
        console.warn("Correct Button does not exist yet.");
    }

    let incorrectButtonOBJ = document.getElementById("wrongBtn");
    if (incorrectButtonOBJ)
    {
        incorrectButtonOBJ.addEventListener("click", wrongAnswer);
    }
    else
    {
        console.warn("Wrong Button does not exist yet.");
    }
    
}


function addSecondaryButtonEventListeners()
{
    let redoBtnOBJ = document.getElementById("redoBtn");
    if (redoBtnOBJ)
    {
        redoBtnOBJ.addEventListener("click", redo);
    }
    else
    {
        console.warn("Redo Button does not exist yet.");
    }

    
}

function onDocumentLoad()
{
    addButtonEventListeners()
    addSecondaryButtonEventListeners()
    fillCardsNotDiscarded();
    addContentToCard();
}



document.addEventListener("DOMContentLoaded", onDocumentLoad);