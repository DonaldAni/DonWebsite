import { getSeasonEffects } from "../shared/js/seasonconsts.js";

const DARCY = document.getElementById("darcy")
const OVERLAY = document.getElementById("overlay")

let seasonEffects = getSeasonEffects()
if(seasonEffects.darcyImage) {
    DARCY.src = `img/darcy/${seasonEffects.darcyImage}`
}
if(seasonEffects.overlayImage) {
    OVERLAY.src = `img/overlays/${seasonEffects.overlayImage}`
    
    // i cant keep fiddling with this code
    OVERLAY.onload = function() {
        let winwid = window.innerWidth * OVERLAY.naturalHeight/window.innerHeight
        console.log(OVERLAY.naturalWidth, winwid)
        if(OVERLAY.naturalWidth < winwid) {
            OVERLAY.style.objectFit = "cover"
        }
    }
}

let jingle = "darcys-jingle.mp3"
if(seasonEffects.jingleOverride) {
    jingle = seasonEffects.jingleOverride
}


if(document.getElementById("blanker")) {
    document.getElementById("blanker").style.opacity = "0%"
}

// <page-jingle src="sound/darcys-jingle.mp3" volume="0.3"></page-jingle>
let pageJingle = document.createElement("page-jingle")
    pageJingle.setAttribute("src", `sound/${jingle}`)
    pageJingle.setAttribute("volume", 0.3)
document.body.append(pageJingle)