const mobilewarning = document.getElementById("mobilewarning")
if(window.innerWidth < 600) {
    mobilewarning.style.display = "block"
} else {
    mobilewarning.style.display = "none"
}

const timmy = document.getElementById("timmy")
const timmytalk = document.getElementById("timmytx")
const breath = new Audio("sound/timmy breath.wav")
console.log(timmy)

timmy.onclick = function() {
    timmytalk.remove()

    // mark the audio to play on the home menu
    localStorage.setItem('playjingle', 'true')

    timmy.src = "img/timmybreath.png"
    breath.play()

    setTimeout(function() {
       window.location.href = "/home"; 
    }, breath.duration*1000)
}

// load seasonal stuff
fetch("/shared/seasondata.json")
    .then(res => res.json())
    .then(data => {
        let currentSeason = data.CURRENT_SEASON
        
        if(!data.seasonEffects) {
            throw new Error("could not apply seasonal theming! no season effects are defined!")
        }
        if(!currentSeason) {
            throw new Error("could not apply seasonal theming! no current season is set!")
        }
        if(!data.seasonEffects[currentSeason]) {
            console.warn(`could not apply seasonal theming! no effects are defined for the current season: ${currentSeason}`)
        }

        let seasonEffects = data.seasonEffects[currentSeason]
        if(seasonEffects.timmyImage) {
            timmy.src = `img/timmies/${seasonEffects.timmyImage}`
        }
        if(seasonEffects.timmyTextOverride) {
            document.getElementById("timmytx").innerHTML = seasonEffects.timmyTextOverride
        }
    })