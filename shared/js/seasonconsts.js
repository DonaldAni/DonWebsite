/*
    Summer 
    June 22nd-September 22nd

    Fall 
    September 23rd-November 30th

    Winter
    December 1st-March 19th

    Spring
    March 20th-June 21st
*/

// I MOVED IT INTO BACKEND/ASSETS/SEASONDATA.JSON CHANGE STUFF THERE
// I MOVED IT INTO BACKEND/ASSETS/SEASONDATA.JSON CHANGE STUFF THERE
// I MOVED IT INTO BACKEND/ASSETS/SEASONDATA.JSON CHANGE STUFF THERE
// I MOVED IT INTO BACKEND/ASSETS/SEASONDATA.JSON CHANGE STUFF THERE

const seasonData = {
    seasonEffects: {
        winter: {
            css: [ "winter.css" ],

            darcyImage: "darcy-christmas.gif",
            overlayImage: "snow.gif",
            jingleOverride: "darcys-jingle-winter.ogg",
        },
        spring: {
            css: [ "spring.css" ],
            
            overlayImage: "petals.gif",

            timmyFolderOverride: "short"
        },
        summer: {
            css: [ "summer.css" ],

            overlayImage: "fire.gif",

            timmyFolderOverride: "short"
        },
        fall: {
            css: [ "fall.css" ],

            overlayImage: "leaves.gif"
        },

        birthday: {
            css: [ "birthday.css" ],

            darcyImage: "darcyfart.gif",
            overlayImage: "streamers.gif",
            jingleOverride: "darcys-jingle-birthday.mp3",

            timmyFolderOverride: "birthday"
        }
    }
}

const curTime = Date.now()
const awesome = new Date()

const winterStart = new Date(awesome.getFullYear(), 10, 30).getTime()
const springStart = new Date(awesome.getFullYear(), 2, 20).getTime()
const summerStart = new Date(awesome.getFullYear(), 5, 22).getTime()
const fallStart   = new Date(awesome.getFullYear(), 8, 23).getTime()

const birthdayStart = new Date(awesome.getFullYear(), 9, 7)
const birthdayEnd   = new Date(awesome.getFullYear(), 9, 14)

function getSeason() { 
    // return "birthday"
    // return "summer"

    // check birthday first since that overrides everything else
    if(curTime >= birthdayStart.getTime() && curTime <= birthdayEnd.getTime()) {
        return "birthday"
    }

    if(curTime >= winterStart || curTime < springStart) {
        return "winter"
    } else if(curTime >= springStart && curTime < summerStart) {
        return "spring"
    } else if(curTime >= summerStart && curTime < fallStart) {
        return "summer"
    } else if(curTime >= fallStart && curTime < winterStart) {
        return "fall"
    }
}

export function getSeasonEffects() {
    let currentSeason = getSeason()
        
    if(!seasonData.seasonEffects) {
        throw new Error("could not apply seasonal theming! no season effects are defined!")
    }
    if(!currentSeason) {
        throw new Error("could not apply seasonal theming! no current season is set!")
    }
    if(!seasonData.seasonEffects[currentSeason]) {
        console.warn(`could not apply seasonal theming! no effects are defined for the current season: ${currentSeason}`)
        return
    }

    return seasonData.seasonEffects[currentSeason]
}