const SEEN_KEY = "seen"
function loadseen() {
    let array = JSON.parse(localStorage.getItem(SEEN_KEY))
    for(let i = 0; i < array.length; i++) {
        if(array[i].endsWith(".mp4")) {
            array[i] = array[i].replace(".mp4", "")
        }
    }

    return array
}
function saveseen(newdata) {
    localStorage.setItem(SEEN_KEY, JSON.stringify(newdata))
}

const CLIP_PAGE = (window.location.hostname !== "localhost") ? "clip" : "clip.html"
function getdurationofvideo(filename) {
    return new Promise((resolve, reject) => {
        let video = document.createElement("video")
        video.preload = "metadata"
        video.src = `videos/${filename}`

        video.addEventListener("loadedmetadata", () => {
            let dur = video.duration

            if(Number.isFinite(dur) && dur > 0) {
                resolve(dur)
            } else {
                reject(new Error("Invalid video duration"))
            }
        }, { once: true })

        video.addEventListener("error", () => {
            reject(new Error("Failed to load video metadata"))
        }, { once: true })
    })
}
function formatvideoduration(duration) {
    let seconds = Math.floor(duration % 60)
    let minutes = Math.floor((duration / 60) % 60)

    seconds = seconds.toString()
    while(seconds.length < 2) {
        seconds = "0" + seconds
    }

    return `${minutes}:${seconds}`
}

const LOADING_TEXT = document.getElementById("loading")
const CARD_CONTAINER = document.getElementById("cardcontainer")

class VideoCard extends HTMLElement {
    constructor() {
        super()
    }

    connectedCallback() {
        this.doit()
    }

    async doit() {
        let seenlist = loadseen()

        this.thumbnail = this.getAttribute("thumbnail")
        this.week = this.getAttribute("week")
        this.year = this.getAttribute("year")
        this.title = this.getAttribute("title")
        this.goesto = this.getAttribute("goesto")
        this.latest = seenlist.includes(this.goesto)
        
        this.assignedduration = !(!this.getAttribute("duration"))

        let seen = false
        for(const vid of loadseen()) {
            if(vid === this.goesto) {
                seen = true
                break
            }
        }
        this.latest = !seen
    
        let card = document.createElement("div")
            card.className = "card"

            let thumbnailholder = document.createElement("div")
                thumbnailholder.className = "thumbnailholder"

                let stupid = document.createElement("div")
                    stupid.style.position = "relative"

                    let thumbnail = document.createElement("img")
                        thumbnail.className = "thumbnail"
                        thumbnail.src = `thumbnails/${this.thumbnail}`
                        if(this.latest) {
                            thumbnail.style.border = "2px solid yellow"
                        }

                    stupid.appendChild(thumbnail)
                    if(this.latest) {
                        let latesttag = document.createElement("img")
                            latesttag.className = "latesttag"
                            latesttag.src = "img/new.png"

                        stupid.appendChild(latesttag)
                    }
                thumbnailholder.appendChild(stupid)
            
            let titlebar = document.createElement("div")
                titlebar.className = "titlebar"
                
                let title = document.createElement("h2")
                    if(!this.getAttribute("year")) {
                        title.textContent = `WEEK OF ${this.week}`
                    } else {
                        title.textContent = `YEAR OF ${this.year}`

                        title.style.fontSize = "300%"
                        title.style.fontStyle = "italic"
                    }
                    if(this.latest) {
                        title.style.color = "yellow"
                    }

                let duration = document.createElement("p")
                    duration.className = "duration"
                    if(!this.assignedduration) {
                        duration.innerText = formatvideoduration(await getdurationofvideo(this.goesto))
                    } else {
                        duration.innerText = formatvideoduration(this.getAttribute("duration"))
                    }
                
                    if(this.latest) {
                        duration.style.color = "yellow"
                    }

                titlebar.appendChild(title)
                titlebar.appendChild(duration)

            let subtitle = document.createElement("p")
                subtitle.className = "subtitle"
                subtitle.textContent = this.title

                if(this.latest) {
                    subtitle.style.color = "orange"
                }

            card.appendChild(thumbnailholder)
            card.appendChild(titlebar)
            card.appendChild(subtitle)

        this.appendChild(card)
        this.addEventListener("click", () => {
            let seen = loadseen()
            if(!seen.includes(this.goesto)) {
                seen.push(this.goesto)
            }
            saveseen(seen)

            window.location.href = `${CLIP_PAGE}?clip=${this.goesto}`
        })
    }
}

customElements.define("video-card", VideoCard)

if(!localStorage.getItem(SEEN_KEY)) {
    fetch("clips.json")
        .then(response => response.json())
        .then(data => {
            let skippedfirst = false
            
            let def = []
            for(const key of Object.keys(data)) {
                if(!skippedfirst) {
                    skippedfirst = true
                    continue
                }
                
                def.push(key)
            }
            
            localStorage.setItem(SEEN_KEY, JSON.stringify(def))
            
            for(const clipkey of Object.keys(data)) {
                console.log(clipkey)
                let card = document.querySelector(`video-card[goesto="${clipkey}"]`)
                if(!card) {
                    continue
                }
                
                let isseen = def.includes(clipkey)
                card.setAttribute("latest", !isseen)
            }

            if(window.location.hostname === "localhost" && window.location.port != "2444") {
                let seen = loadseen()

                for(const clipkey of Object.keys(data)) {
                    let clipdata = data[clipkey]

                    let card = document.createElement("video-card")
                        card.setAttribute("thumbnail", clipdata.thumbnail)
                        card.setAttribute("week", clipdata.week)
                        card.setAttribute("title", clipdata.title)

                        let isseen = seen.includes(clipkey)
                        card.setAttribute("latest", !isseen)

                        card.setAttribute("goesto", clipkey)

                    CARD_CONTAINER.appendChild(card)
                }
            }


            LOADING_TEXT.remove()
        })
} else {
    LOADING_TEXT.remove()
}

let coty = document.getElementById("cotycontainer")
if(coty) {
    coty.addEventListener("click", () => {
        let seen = loadseen()
        if(!seen.includes(coty.getAttribute("goesto"))) {
            seen.push(coty.getAttribute("goesto"))
        }
        saveseen(seen)

        window.location.href = `${CLIP_PAGE}?clip=${coty.getAttribute("goesto")}`
    })
}