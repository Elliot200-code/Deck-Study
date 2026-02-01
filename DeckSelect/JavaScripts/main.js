

function createExportMessage(i)
{
    const deckOBJ = getDecks()[i]

    const downloadBlob = new Blob([JSON.stringify(deckOBJ)],{type:"application/json"})
    const downloadURL = URL.createObjectURL(downloadBlob)

    console.log(downloadURL)


    return `<a download="Deck: ${deckOBJ.title}.json" href="${downloadURL}">
        <button class="exportButton">Export</button>
    </a>`
}


function appendDeckMessages()
{
    const deckList = getDecks()
    let divToAppendTo = document.getElementById("cardsListDiv")
    console.log(deckList.length)
    for (let c = 0; c < deckList.length; c++)
    {
        const elementToAppend = `
        <div class="deckOptionDiv">
            <div class="topRow">
                <button class="clickableOption" onclick="onOptionClick(this)">${deckList[c].title}</button>
                <div class="btnsDiv">
                    <button class="deleteDeck">Delete</button>
                    <button class="editDeckMessage" onclick="editDeck(this)">Edit</button>
                    ${createExportMessage(c)}
                </div>
            </div>
            <div class="bottomRow">
                <span class='metadataTxt'>Author: ${deckList[c].author}</span>
                <span class='metadataTxt deckIdSpan'>${deckList[c].deckId}</span>
            </div>
        </div>
        `
        divToAppendTo.innerHTML += elementToAppend
    }
}

function getBTNName(domInput)
{
    const OBJToDelete = domInput.parentElement.parentElement.parentElement
    console.log(OBJToDelete)
    const deckToRemove = OBJToDelete.getElementsByClassName("deckIdSpan")[0].innerHTML
    return deckToRemove
}

function addListenerToUploads()
{
    const uploadInput = document.getElementById("uploadFile")
    uploadInput.addEventListener("change",async function(e)
    {
        try
        {
            const fileTxt = await e.target.files[0].text()
            console.log(JSON.parse(fileTxt))
            updateDeck(JSON.parse(fileTxt))
            window.location.reload()
        }
        catch
        {
            alert("Your file is invalid.")
            console.error("Invalid Json File")
        }
    })
}

function deleteSelf()
{
    const OBJToDelete = this.parentElement.parentElement
    const deckToRemove = OBJToDelete.getElementsByClassName("clickableOption")[0].innerHTML
    alert("You removed: " + "|" + deckToRemove + "|")
    //removeDeck(deckToRemove)
    //window.location.reload()
}

function loadDeleteButtons()
{
    let deleteButtonClass = document.getElementsByClassName("deleteDeck")
    for (let j = 0; j < deleteButtonClass.length; j++)
    {
        const btnName = getBTNName(deleteButtonClass[j])
        console.log("A delete option is " + btnName)
        deleteButtonClass[j].addEventListener("click", () => showWarning(btnName))
    }
}

function onOptionClick(a)
{
    
    const parentDiv = a.parentElement.parentElement
    const idSpan = parentDiv.getElementsByClassName("deckIdSpan")[0]
    const idHTML = idSpan.innerHTML
    changeCurrentDeck(idHTML)
    showFlashcardSettings()

    console.log(idHTML)



}

function onDocumentLoad()
{
    appendDeckMessages()
//    let btnClass = document.getElementsByClassName("clickableOption")
//    for(let k = 0; k < btnClass.length; k++)
//    {
//        btnClass[k].addEventListener("click",onOptionClick)
//    }
    loadDeleteButtons()
    addListenerToUploads()
}

function editDeck(a)
{
    const parentDeck = a.parentElement.parentElement.parentElement
    const deckHTML = parentDeck.getElementsByClassName("deckIdSpan")[0].innerHTML
    changeCurrentDeck(parseFloat(deckHTML))
    console.log(deckHTML)
    window.open("../../Deck Editor/index.html")
}

function createNewDeck()
{

    let randomNum = Math.random()

    const blankDeckTemplate = 
    {
        "title":"New Deck",
        "author":"Unknown Author",
        "subject":"Unknown Subject",
        "deckId":randomNum,
        "questions":[
            {
                "definition":"",
                "term":""
            }
        ]
    }
    updateDeck(blankDeckTemplate)
    changeCurrentDeck(randomNum)
    window.open("../../Deck Editor/index.html")
    window.location.reload()
}

document.addEventListener("DOMContentLoaded",onDocumentLoad)
