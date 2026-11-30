import { getSeasonEffects } from "./seasonconsts.js"

let loadCSS = function(url) {
    let link = document.createElement("link")
        link.rel = "stylesheet"
        link.type = "text/css"
        link.href = `/shared/css/seasons/${url}`

    document.head.append(link)
}

let seasonEffects = getSeasonEffects()

let typeofCSS = typeof seasonEffects.css
switch(typeofCSS) {
    case "string":
        loadCSS(seasonEffects.css)
    break
    case "object":
        for(const cssfile of seasonEffects.css) {
            loadCSS(cssfile)
        }
    break
    case "undefined":
    break

    default:
        console.warn(`invalid type of css definition: ${typeofCSS}`)
    break
}