
function toggleShuffle()
{

    const shuffling = getSettings().shuffle
    console.log("Shuffling: " + shuffling)
    changeSetting("shuffle", !shuffling)

    const shuffleBtn = document.getElementById("flashcardShuffleBtn")
    if (!shuffling)
    {
        shuffleBtn.innerHTML = "On"
        shuffleBtn.style.backgroundColor = "#0f8"
    }
    else
    {
        shuffleBtn.innerHTML = "Off"
        shuffleBtn.style.backgroundColor = "gray"
    }

}



function addListenerToFlashcardBox()
{   
    const flashcardCloseBtnId = document.getElementById("flashcardsXBtn")
    console.log(flashcardCloseBtnId)
    flashcardCloseBtnId.addEventListener("click",hideFlashcardSettings)
    
}

function removeEventListenerFromFlashcardBox()
{   
    const flashcardCloseBtnId = document.getElementById("flashcardsXBtn")
    flashcardCloseBtnId.removeEventListener("click",hideFlashcardSettings)
}


function toggleFlashcardGuessBtn()
{
    const isGuessingTerm = getSettings().guessingTerm
    const flashcardGuesBTNId = document.getElementById("flashcardGuessBtn")
    if (isGuessingTerm)
    {
        changeSetting("guessingTerm",false)
        flashcardGuesBTNId.innerHTML = "Definition"
    }
    else
    {
        changeSetting("guessingTerm",true)
        flashcardGuesBTNId.innerHTML = "Term"
    }
    console.log(getSettings().guessingTerm)

}

function addFlashcardGuessBTNListener()
{
    const isGuessingTerm = getSettings().guessingTerm
    const flashcardGuesBTNId = document.getElementById("flashcardGuessBtn")
    if (isGuessingTerm)
    {
        flashcardGuesBTNId.innerHTML = "Term"
    }
    else
    {
        flashcardGuesBTNId.innerHTML = "Definition"
    }

    flashcardGuesBTNId.addEventListener("click",toggleFlashcardGuessBtn)
}

function removeFlashcardGuessBTNListener()
{
    const flashcardGuesBTNId = document.getElementById("flashcardGuessBtn")
    flashcardGuesBTNId.removeEventListener("click",toggleFlashcardGuessBtn)
}

function moveToFlashcardPage()
{
    window.open("../../Flashcards/index.html")
    hideFlashcardSettings()
}

function addFlashcardGoBtnEventListener()
{
    const flashcardGoBtn = document.getElementById("flashcardGoBtn")
    flashcardGoBtn.addEventListener("click",moveToFlashcardPage)
}

function removeFlashcardGoBtnEventListener()
{
    const flashcardGoBtn = document.getElementById("flashcardGoBtn")
    flashcardGoBtn.removeEventListener("click",moveToFlashcardPage)
}




function showFlashcardSettings(){
    addFlashcardGoBtnEventListener()
    addListenerToFlashcardBox()
    addFlashcardGuessBTNListener()
    document.getElementById("flashcardSettingsBox").style.display = "inline"
}

function hideFlashcardSettings(){
    removeFlashcardGoBtnEventListener()
    removeEventListenerFromFlashcardBox()
    removeFlashcardGuessBTNListener()
    document.getElementById("flashcardSettingsBox").style.display = "none"
}

function loadFlashcardSettingsOnReady(){
    toggleShuffle()
    toggleShuffle()
}



document.addEventListener("DOMContentLoaded",loadFlashcardSettingsOnReady)