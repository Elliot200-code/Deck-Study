let cardToPossiblyDelete

function deleteDeckForever()
{
    removeDeck(cardToPossiblyDelete)
    window.location.reload()
}

function hideConfirmationBox()
{
    const deleteConfirmationDiv = document.getElementById("deleteConfirmation")
    deleteConfirmationDiv.style.display = "none"
}

/*

This code is pretty much useless when I figured out how to do it a better way:

function addEventListenerToDeleteButton()
{
    const buttonToAdd = document.getElementById("deleteForeverButton")
    buttonToAdd.addEventListener("click", deleteDeckForever)
}

function removeEventListenerFromDeleteButton()
{
    const buttonToAdd = document.getElementById("deleteForeverButton")
    buttonToAdd.removeEventListener("click", deleteDeckForever)
}
*/

function showWarning(currentCard)
{
    const deleteConfirmationDiv = document.getElementById("deleteConfirmation")
    deleteConfirmationDiv.style.display = "flex"
    cardToPossiblyDelete = currentCard
}
