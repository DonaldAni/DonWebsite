import { getSeason } from "../shared/js/seasonconsts.js";

const DARCY = document.getElementById("darcy")
const OVERLAY = document.getElementById("overlay")

fetch("/shared/seasondata.json")
    .then(res => res.json())
    .then(data => {
        let currentSeason = getSeason()
        console.log(currentSeason)
        
        if(!data.seasonEffects) {
            throw new Error("could not apply seasonal theming! no season effects are defined!")
        }
        if(!data.seasonEffects[currentSeason]) {
            console.warn(`could not apply seasonal theming! no effects are defined for the current season: ${currentSeason}`)
            return
        }

        let seasonEffects = data.seasonEffects[currentSeason]
        if(seasonEffects.darcyImage) {
            DARCY.src = `img/darcy/${seasonEffects.darcyImage}`
        }
        if(seasonEffects.overlayImage) {
            OVERLAY.src = `img/overlays/${seasonEffects.overlayImage}`
        }
    })