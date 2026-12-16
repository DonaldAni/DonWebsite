/*
<div class="comment">
    <div class="comment-top">
        <h3 class="comment-name">
            ms_kaylaa
        </h3>

        <p class="comment-date">
            11/11/11 @ 12:00AM
        </p>
    </div>
    <p>
        this can go reeeeallllly looooooooooong wooooooah wqoooooooooooooaah
    </p>
</div>
*/

const NAME_INPUT = document.getElementById("nameinput")
const COMMENT_INPUT = document.getElementById("contentinput")
const POST_BUTTON = document.getElementById("post")

const COMMENT_LIST = document.getElementById("commentlist")
const COMMENTS_STATUS = document.getElementById("commentstatus")

const specials = {
    "ms_kaylaa": "#ff5b9f",
    "donaldani": "#ff7700",

    // other people featured in clips
    "kinglikiliki": "#793a80",
    "hexose": "#dc4eff"
}

function makecomment(name, content, time) {
    let comment = document.createElement("div")
        comment.className = "comment"

        let commentTop = document.createElement("div")
            commentTop.className = "comment-top"

            let commentName = document.createElement("h3")
                commentName.className = "comment-name"

                commentName.innerText = name

                for(const specialname of Object.keys(specials)) {
                    if(name.toLowerCase() == specialname) {
                        commentName.style.color = specials[specialname]
                    }
                }
            
            let commentDate = document.createElement("p")
                commentDate.className = "comment-date"

                let formatted = new Date(time * 1000).toLocaleString("en-US", {
                    // outputs like MM/DD/YY @ HH:MM
                    
                    month: "numeric",
                    day: "numeric",
                    year: "numeric",

                    hour: "numeric",
                    minute: "numeric",
                }).replace(", ", " @ ")

                commentDate.innerText = formatted

            commentTop.append(commentName, commentDate)
        comment.append(commentTop)
    
        let text = document.createElement("p")
            text.innerText = content
        comment.append(text)
    return comment
}

// I GUESS I DONT NEED TO REFETCH THE CLIP
// BECAUSE IT REMEMBERS THE VARIABLE FROM THE OTHER SCRIPT
// NIGHTMARE LANGUAGE

POST_BUTTON.addEventListener("click", () => {
    // get clip from url
    let rawparams = window.location.search
    let params = new URLSearchParams(rawparams)

    let clip = params.get("clip")
    if(!clip) {
        return
    }

    let name = NAME_INPUT.value
    let content = COMMENT_INPUT.value

    POST_BUTTON.disabled = true
    fetch(`https://api.donaldani.org/cotw/comments?clip=${clip}`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            name: name,
            content: content
        })
    })
        .then(res => {
            if(!res.ok) {
                alert("something went wrong posting your comment! check console")
                console.print(`${res.status}: ${res.statusText}`)
                return
            }
            
            NAME_INPUT.value = ""
            COMMENT_INPUT.value = ""
            loadcomments()
        })
})

async function loadcomments() {
    // get clip from url
    let rawparams = window.location.search
    let params = new URLSearchParams(rawparams)

    let clip = params.get("clip")

    if(!clip) {
        return
    }

    let res = await fetch(`https://api.donaldani.org/cotw/comments?clip=${clip}`)

    if(!res.ok) {
        COMMENTS_STATUS.innerText = "failed to fetch comments. server may be down, try again later"
        return
    }

    let data = await res.json()

    NAME_INPUT.disabled = false
    COMMENT_INPUT.disabled = false
    POST_BUTTON.disabled = false

    COMMENT_LIST.replaceChildren()
    for(const comment of data.sort((a,b) => a.time < b.time)) {
        COMMENT_LIST.append(makecomment(comment.name, comment.content, comment.time))
    }

    COMMENT_LIST.style.display = "unset"
    console.log(COMMENT_LIST.style.display)

    if(data.length <= 0) {
        COMMENTS_STATUS.innerText = "no comments yet. why not leave one?"
        return
    }
    COMMENTS_STATUS.remove()
}

COMMENT_LIST.style.display = "none"

NAME_INPUT.disabled = true
COMMENT_INPUT.disabled = true
POST_BUTTON.disabled = true
loadcomments()