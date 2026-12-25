const cursors = {}
const cursorDiv = document.createElement("div")
    cursorDiv.id = "cursors"
document.body.append(cursorDiv)

const cursorStyle = document.createElement("link")
    cursorStyle.rel = "stylesheet"
    cursorStyle.href = "/shared/css/cursors.css"
document.head.append(cursorStyle)

function makeCursor() {
    let cursor = document.createElement("img")
        cursor.src = "/shared/img/cursor.png"
        cursor.className = "cursor"

    return cursor
}
function setupCursor(person) {
    let cursor = makeCursor()
    cursor.style.left = person.x + "px"
    cursor.style.top = person.y + "px"

    cursors[person.uuid] = {
        element: cursor,

        x: person.x,
        y: person.y,

        curx: person.x,
        cury: person.y
    }

    cursorDiv.append(cursor)
}

function lerp(a, b, f) {
    return a + (b - a) * f
}

let animLoop
let lastTime
function animate(now) {
    if(!lastTime) {
        lastTime = now
    }
    let dt = Math.max((now - lastTime) / 1000, 1./15.)

    for(const uuid of Object.keys(cursors)) {
        let cursor = cursors[uuid]
        // console.log(cursor)

        let alpha = dt*5
        if(cursor.curx == -1000) {
            alpha = 1
        } 

        let newx = lerp(cursor.curx, cursor.x, alpha)
        let newy = lerp(cursor.cury, cursor.y, alpha)

        cursor.element.style.left = newx + "px"
        cursor.element.style.top = newy + "px"

        cursor.curx = newx
        cursor.cury = newy
    }

    lastTime = now
    animLoop = requestAnimationFrame(animate)
}
animLoop = requestAnimationFrame(animate)

let sock

// https://www.reddit.com/r/neocities/s/TdAxD5AYfx
let isMobile = function(){
  return (window.matchMedia("(any-hover:none)").matches) 
}

if(isMobile()) {
    sock = new WebSocket("wss://api.donaldani.org/cursors/connect")
    sock.addEventListener('open', () => {
        console.log("socket connection successful")
        sockConnected = true

        let path = window.location.pathname
        if(!path.endsWith("index.html")) {
            if(path.endsWith("/")) {
                path += "index.html"
            } else {
                path += "/index.html"
            }
        }

        sock.send(
            JSON.stringify({
                type: "hello",
                args: [
                    path
                ]
            })
        )
    })

    const msgHandlers = {
        roomState: (args) => {
            if(args.length == 0) {
                console.log("only one here")
                return
            }

            for(const person of args) {
                setupCursor(person)
            }
        },
        cursorJoin: (args) => {
            let uuid = args[0]

            setupCursor({
                uuid: uuid,

                x: -1000,
                y: -1000
            })
        },
        cursorLeave: (args) => {
            for(const uuid of Object.keys(cursors)) {
                if(uuid == args[0]) {
                    cursors[uuid].element.remove()
                    delete cursors[uuid]
                    break
                }
            }
        },

        moved: (args) => {
            for(const uuid of Object.keys(cursors)) {
                if(uuid == args[0]) {
                    cursors[uuid].x = args[1]
                    cursors[uuid].y = args[2]
                }else {
                }
            }
        }
    }
    sock.addEventListener("message", (ev) => {
        let data = JSON.parse(ev.data)

        if(Object.keys(msgHandlers).includes(data.type)) {
            msgHandlers[data.type](data.args)
        }
    })
}
let sockConnected = false

console.log(window.location.pathname)

let x = 0
let y = 0
let scroll = 0

const MOVE_SEND_THRESHOLD = 5

function sendPosition() {
    if(!sockConnected) {
        return
    }

    if(Object.keys(cursors).length == 0) {
        return
    }
    
    sock.send(
        JSON.stringify({
            type: "moved",
            args: [
                x, y + scroll
            ]
        })
    )
}
window.addEventListener("mousemove", function(ev) {
    let distance = Math.sqrt(Math.pow(ev.x - x, 2) + Math.pow(ev.y - y, 2))
    if(distance < MOVE_SEND_THRESHOLD) {
        return
    }

    x = ev.x
    y = ev.y

    sendPosition()
})
window.addEventListener("scroll", () => {
    scroll = window.scrollY
    sendPosition()
})