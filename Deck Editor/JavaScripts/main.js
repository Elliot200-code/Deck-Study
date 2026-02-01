/*
class MouseClass
{

    #xPos
    #yPos

    constructor()
    {
        this.#xPos = 0
        this.#yPos = 0
        document.addEventListener("mousemove", (e) => this.changePos(e))
    }

    changePos(e)
    {
        this.#xPos = e.pageX
        this.#yPos = e.pageY
    }

    getXPos()
    {
        return this.#xPos
    }

    getYPos()
    {
        return this.#yPos
    }

    destroy()
    {
        document.removeEventListener("mousemove", (e) => this.changePos(e))
    }
}

const mouseClass = new MouseClass()
*/




function generateNewCard(cardDefinition, cardTerm)
{
    const cardCreationDiv = document.getElementById("cardCreationDiv")
    const HTMLToAdd = `<div class="singleCardDiv">
            <textarea class="definitionBox" placeholder="Definition">${cardDefinition}</textarea>
            <textarea class="termBox" placeholder="Term">${cardTerm}</textarea>
            <div class="buttonsDiv">
                <button class="upBtn" onclick="moveUp(this)">Up</button>
                <button class="downBtn" onclick="moveDown(this)">Down</button>
                <br>
                <button class="addBtn" onclick="insertCard(this)">+</button>
                <button class="subtractBtn" onclick="deleteCard(this)">-</button>
            </div>
        </div>`
    return HTMLToAdd
}



function changeMetadata(title,author,ID)
{
    const titleSpan = document.getElementById("titleTextBox")
    const authorSpan = document.getElementById("authorTextBox")
    const IDSpan = document.getElementById("idText")

    titleSpan.value = title
    authorSpan.value = author
    IDSpan.innerHTML = ID

}

function retrieveMetadata()
{
    const titleSpan = document.getElementById("titleTextBox")
    const authorSpan = document.getElementById("authorTextBox")
    const IDSpan = document.getElementById("idText")

    const returnJson = 
    {
        title: titleSpan.value,
        author: authorSpan.value,
        deckId: IDSpan.innerHTML
    }

    return returnJson
}

function exportTheJson()
{
    let jsonToReturn = retrieveMetadata()
    jsonToReturn.questions = retrieveAllCards()
    return jsonToReturn
}

function retrieveAllCards()
{
    const definitionBox = document.getElementsByClassName("definitionBox")
    const termBox = document.getElementsByClassName("termBox")

    let cardsArr = []

    for (let j = 0; j < definitionBox.length; j++)
    {
        const cardTOAddToArr = 
        {
            definition:definitionBox[j].value,
            term:termBox[j].value,
        }
        cardsArr.push(cardTOAddToArr)
    }

    return cardsArr
}

function importDeck(deckToImport)
{
    const cardCreationDiv = document.getElementById("cardCreationDiv")
    
    cardCreationDiv.innerHTML = ""

    changeMetadata(deckToImport.title, deckToImport.author, deckToImport.deckId)

    console.log(deckToImport.title)

    let cardsList = deckToImport.questions

    console.log(cardsList)

    for (let i = 0; i < cardsList.length; i++)
    {
        console.log(i)

        cardCreationDiv.innerHTML += generateNewCard(cardsList[i].definition, cardsList[i].term)
    }
}

function moveUp(a)
{
    const parentElem = a.parentElement.parentElement
    const parentDiv = parentElem.parentElement
    const childrenArr = Array.from(parentDiv.children)
    const indexOfSelf = childrenArr.indexOf(parentElem)
    if (indexOfSelf <= 0)
    {
    }
    else
    {
        const selfElem = parentElem
        const transElem = childrenArr[indexOfSelf - 1]
        const transElemReplacement = selfElem.cloneNode(true)
        selfElem.replaceWith(transElem.cloneNode(true))
        transElem.replaceWith(transElemReplacement)
    }
    
}

function moveDown(a)
{
    const parentElem = a.parentElement.parentElement
    const parentDiv = parentElem.parentElement
    const childrenArr = Array.from(parentDiv.children)
    const indexOfSelf = childrenArr.indexOf(parentElem)
    if (indexOfSelf >= childrenArr.length -1)
    {
    }
    else
    {
        const selfElem = parentElem
        const transElem = childrenArr[indexOfSelf + 1]
        const transElemReplacement = selfElem.cloneNode(true)
        selfElem.replaceWith(transElem.cloneNode(true))
        transElem.replaceWith(transElemReplacement)
    }
    
}

const cardConstructorHTML = `
       <div class="singleCardDiv">
            <textarea class="definitionBox" placeholder="Definition"></textarea>
            <textarea class="termBox" placeholder="Term"></textarea>
            <div class="buttonsDiv">
                <button class="upBtn" onclick="moveUp(this)">Up</button>
                <button class="downBtn" onclick="moveDown(this)">Down</button>
                <br>
                <button class="addBtn" onclick="insertCard(this)">+</button>
                <button class="subtractBtn" onclick="deleteCard(this)">-</button>
            </div>
        </div>
`



function constructCard()
{
    const returnCard = document.createElement("div")
    returnCard.innerHTML = cardConstructorHTML
    return Array.from(returnCard.children)[0]
}

function insertCard(a)
{
    const parentElem = a.parentElement.parentElement
    const childrenArr = Array.from(parentElem.parentElement.children)
    const currentIdx = childrenArr.indexOf(parentElem)
    


    if (currentIdx === Array.from(parentElem.parentElement.children).length - 1)
    {
        console.log("Child appended")
        document.getElementById("cardCreationDiv").appendChild(constructCard())
    }
    else
    {
        const elementToInsertBefore = Array.from(parentElem.parentElement.children)[currentIdx + 1]
        document.getElementById("cardCreationDiv").insertBefore(constructCard(),elementToInsertBefore)
    }

}

function deleteCard(a)
{


    const parentElem = a.parentElement.parentElement
    parentElem.parentElement.removeChild(parentElem)

    const parentArr = Array.from(document.getElementById("cardCreationDiv").children)
    console.log(parentArr)

    if (parentArr.length == 0)
    {
        document.getElementById("cardCreationDiv").appendChild(constructCard())
    }


}


function importCurrentDeck()
{
    const cardInfo = retrieveCardParent()
    console.log("CardData" + JSON.stringify(cardInfo))
    importDeck(cardInfo)
}

document.addEventListener("DOMContentLoaded",importCurrentDeck)


function saveDeck()
{
    updateDeck((exportTheJson()))
}