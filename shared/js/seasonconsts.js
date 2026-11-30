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

const curTime = Date.now()
const awesome = new Date()

const winterStart = new Date(awesome.getFullYear(), 10, 30).getTime()
const springStart = new Date(awesome.getFullYear(), 2, 20).getTime()
const summerStart = new Date(awesome.getFullYear(), 5, 22).getTime()
const fallStart   = new Date(awesome.getFullYear(), 8, 23).getTime()

const birthdayStart = new Date(awesome.getFullYear(), 9, 7)
const birthdayEnd   = new Date(awesome.getFullYear(), 9, 14)

export function getSeason() { 
    // return "birthday"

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