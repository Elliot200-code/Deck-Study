
const forbiddenLocalStorageList = [
    "_currentDeck",
    "_settings"
]


const spanishColors = {
    title:"Colors in Spanish",
    author:"Elliot O'Dette",
    deckId:.59203892,
    questions:[
        {
            term:"Rojo",
            definition:"Red"
        },
        {
            term:"Anaranjada",
            definition:"Orange"
        },
        {
            term:"Amarillo",
            definition:"Yellow"
        },
        {
            term:"Verde",
            definition:"Green"
        },
        {
            term:"Azul",
            definition:"Blue"
        },
        {
            term:"Moreno",
            definition:"Purple"
        },
    ]
}



const polyatomicIons = {
    title:"Polyatomic Ions",
    author:"Elliot O'Dette",
    deckId:0.6516154,
    questions:[
        {
            term:"(NO3)-",
            definition:"Nitrate"
        },
        {
            term:"(NO2)-",
            definition:"Nitrite"
        },
        {
            term:"(CH3COO)-",
            definition:"Acetate"
        },
        {
            term:"(NH4)+",
            definition:"Ammonium"
        },
        {
            term:"(SO4)2-",
            definition:"Sulfate"
        },
        {
            term:"(CO3)2-",
            definition:"Carbonate"
        },        {
            term:"(CO2)2-",
            definition:"Carbonite"
        },
        {
            term:"(OH)-",
            definition:"Hydroxide"
        },
        {
            term:"(PO4)3-",
            definition:"Phosphate"
        },
        {
            term:"(PO3)3-",
            definition:"Phosphite"
        },
        {
            term:"(CN)-",
            definition:"Cyanide"
        },
        {
            term:"(MnO4)-",
            definition:"Permanganate"
        },
    ]
}



function createSettingsIfNoneExist()
{
    if (localStorage.getItem("_settings") === null)
    {
        localStorage.setItem("_settings","{}")
    }

    let jsonFromLocalStorage = localStorage.getItem("_settings")
    jsonFromLocalStorage = JSON.parse(jsonFromLocalStorage)
    

    if (jsonFromLocalStorage.shuffle === undefined)
    {
        changeSetting("shuffle",false)
    }

    if (jsonFromLocalStorage.guessingTerm === undefined)
    {
        changeSetting("guessingTerm",false)
    }

}

createSettingsIfNoneExist()

function changeCurrentDeck(deckName)
{
/*
    for (let i = 0; i < localStorage.length; i++)
    {
        const thisKey = localStorage.key(i)
        try
        {
            const thisItem = localStorage.getItem(thisKey)
            const thisJson = JSON.parse(thisItem)
            if (thisJson.deckId === deckName)
            {
                localStorage.setItem("_currentDeck",thisJson.deckId)
            } 
            else
            {
                continue
            }
        }
        catch
        {
            console.log("The dang deck could not be found.")
        }
    }
*/
    localStorage.setItem("_currentDeck",deckName)

}

function retrieveCurrentDeck()
{
    return localStorage.getItem("_currentDeck")
}

function setSettings(settingsToApply)
{
    const settingToAdd = JSON.stringify(settingsToApply)
    localStorage.setItem("_settings",settingToAdd)
}

function getSettings()
{
    const itemToParse = localStorage.getItem("_settings")
    return JSON.parse(itemToParse)
}

function changeSetting(settingToChange,newVal)
{
    let oldJson = getSettings()
    oldJson[settingToChange] = newVal
    setSettings(oldJson)
}


function updateDeck(deckToUpdate)
{
    localStorage.setItem(deckToUpdate.deckId, JSON.stringify(deckToUpdate))
}

//updateDeck(polyatomicIons)



function getDecks()
{
    let deckList = []
    for (let i = 0; i < localStorage.length; i++)
    {
        let k = localStorage.key(i)
        let v = localStorage.getItem(k)
        if (!(forbiddenLocalStorageList.includes(k)))
        {
            console.log(k)
            let j = JSON.parse(v)
            deckList.push(j)
        }
    }
    return deckList;
}


function removeDeck(idToRemove)
{
    console.log("Removing dedck")
    if (localStorage.getItem(idToRemove))
    {
        localStorage.removeItem(idToRemove)
    }
    else
    {
        alert("Could not find " + idToRemove)
    }
}

function retrieveCardData()
{

    if (retrieveCurrentDeck())
    {
        let currentDeckName = parseFloat(retrieveCurrentDeck())
        console.log(currentDeckName)
        let retDeckStr = localStorage.getItem(currentDeckName)
        console.log(retDeckStr)
        return JSON.parse(retDeckStr).questions
    }
    else
    {
        console.warn("The deck could not be found")
        return null
    }
}

function idExists(idToCheck)
{
    return (localStorage.key(idToCheck) !== null ? true : false)
}

function retrieveCardParent()
{
    if (retrieveCurrentDeck())
    {
        let currentDeckName = parseFloat(retrieveCurrentDeck())
        console.log(currentDeckName)
        let retDeckStr = localStorage.getItem(currentDeckName)
        console.log(retDeckStr)
        return JSON.parse(retDeckStr)
    }
    else
    {
        console.warn("The deck could not be found")
        return null
    }
}