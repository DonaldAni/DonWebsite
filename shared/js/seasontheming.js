import { getSeason } from "./seasonconsts.js"

let loadCSS = function(url) {
    let link = document.createElement("link")
        link.rel = "stylesheet"
        link.type = "text/css"
        link.href = `/shared/css/seasons/${url}`

    document.head.append(link)
}

fetch("/shared/seasondata.json")
    .then(res => res.json())
    .then(data => {
        let currentSeason = getSeason()
        
        if(!data.seasonEffects) {
            throw new Error("could not apply seasonal theming! no season effects are defined!")
        }
        if(!currentSeason) {
            throw new Error("could not apply seasonal theming! no current season is set!")
        }
        if(!data.seasonEffects[currentSeason]) {
            console.warn(`could not apply seasonal theming! no effects are defined for the current season: ${currentSeason}`)
            return
        }

        let typeofCSS = typeof data.seasonEffects[currentSeason].css
        switch(typeofCSS) {
            case "string":
                loadCSS(data.seasonEffects[currentSeason].css)
            break
            case "object":
                for(const cssfile of data.seasonEffects[currentSeason].css) {
                    loadCSS(cssfile)
                }
            break
            case "undefined":
            break

            default:
                console.warn(`invalid type of css definition: ${typeofCSS}`)
            break
        }
    })