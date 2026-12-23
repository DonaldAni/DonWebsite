// this is already in every page so might as well just hitch onto that
//let scr = document.createElement("script")
//document.body.appendChild(scr)
let mp = document.createElement("script")
    mp.src = "/shared/js/musicplayer.js"
    document.body.append(mp)
let c = document.createElement("script")
    c.src = "/shared/js/cursors.js"
    document.body.append(c)
/*let st = document.createElement("script")
    st.src = "/shared/js/seasontheming.js"
    st.type = "module"
    document.body.append(st)*/

class TopbarEntry {
    constructor(img, link, social=false) {
        this.img = img
        this.link = link
        this.social = social
    }
}

// social links
let toadd = [
    new TopbarEntry("home", "/home"),
    new TopbarEntry("twitter", "https://x.com/DonaldAni1010", true),
    new TopbarEntry("roblox", "https://www.roblox.com/users/349593445/profile", true),
    new TopbarEntry("youtube", "https://www.youtube.com/@donaldani0/videos", true),
    new TopbarEntry("comms", "https://donaldani.com"),
    new TopbarEntry("games", "/games"),
    new TopbarEntry("ask", "/questions"),
    new TopbarEntry("chat", "/chatroom"),
    new TopbarEntry("blog", "/blog"),
    new TopbarEntry("ads", "https://api.donaldani.org/philads/submit.html"),
    new TopbarEntry("VC", "/voicechat"),
]

// marquee texts
// could hide secret strings in here
let canpick = [
    "the bugs are back",
    "the glunch just grew legs im.. im terrified dude.",
    "my girl bought me my first car, damn man im selling that immediately",
    "high spirits, high power",
    "dancing, walking rearranging furniture! kayla's, shopping, i let the mike out of his cage!",
    "shoutout the hemmylings",
    "shoutout the sunglasses team",
    "shoutout the <a href=\"/home\">artist</a> of this website",
    "i hope i remember to pay for this site",
    "im 0-22 in wrestling, JV warrior???",
    "sniper is the worst class, you should die if you main him #truthnuke",
    "is 3'2'' 400lbs good? im trying to cut down to 6'9'' 125 lbs.",
    "check out <a href=\"https://hexose.cc\">hexose.cc</a>",
    "paint please, the glunch is escaping.",
    "THE BUGS ARE STILL HERE",
    "you ain't seen ten bands in your life, jit.",
    "tied the ops to the back of a trackhawk and dragged 'em around the block for 24-hours.",
    "i am to be respected!!!!!!!!!!!",
    "im smoking on dinkelberg.",
    "ops wanted some initiative, blew up their entire quadrant i'm movin' like oppenheimer.",
    "she dropped that booty on me from an egregarious angle.",
    '<img src="/shared/img/topbar/telemove.gif" style="height: 8vh"><img src="/shared/img/topbar/telemove.gif" style="height: 8vh" width="150"><img src="/shared/img/topbar/telemove.gif" style="height: 8vh"><img src="/shared/img/topbar/telemove.gif" style="height: 8vh">',
    '<img src="/shared/img/topbar/Snowy_Egret.png" style="height: 8vh">',
    '<img src="/shared/img/topbar/gamemakererror.png" style="height: 8vh">',
    '<img src="/shared/img/topbar/malcom.png" style="height: 8vh" width="250">',
    '<img src="/shared/img/topbar/adobeanimate.png" style="height: 8vh">',
    '<span style="color: rgb(219, 21, 21)">cass</span> ill kill you, you you YOU.',
    '<span style="color: rgb(219, 21, 21)">dont put alyanna in the secrets tab.</span>',
    'happy new year <span style="color: rgb(255, 227, 190)">2002!</span>',
    '<audio controls> <source src="/shared/img/topbar/sound/pollyanna.ogg" type="audio/ogg"></audio>',
    'do you know the muffin man.',
    'you should definetly <a href=https://donaldani.com>commission</a> me',
    '',

    // ones i added
    "fart mode: TRUE",
    "poop mode: ON",
    "<a target=\'_blank\' href=\'https://phil.kayladotcom.org/getfile/sapsucker%20rays\'>click me</a>",
    '<span style="color: rgb(255, 91, 159)">i have hacked donald\'s website. do not resist me. -kayla</span>',
    '<span style="color: rgb(255, 91, 159)">' +
        "okay, look. it's me again. listen, i got into some pretty hot water here. long story short, do you have $200,000 dollars that i can borrow? -kayla" +
        '</span>',
    ":-)",
    "downloading virus...",
    "you are 1,000,000th visitor! <a target=\'_blank\' href=\'https://phil.kayladotcom.org/getfile/sapsucker%20rays\'>click here for prize!</a>",
    '<img src="https://phil.kayladotcom.org/getfile/youll never unsee" style="height: 8vh" width="200">',
    '<img src="/shared/img/topbar/medic.png" style="height: 8vh" width="400">',
    '<img src="/shared/img/topbar/smoke.png" style="height: 8vh">',
    
    
    
    
    
    
     'ţ̸̡̡̨̨̨̨̨̢̡̧̢̢͚̱̥̟͍̝̙͉͚͎͕͙͈̺̹̘̗̯̜̝̤̰̥̱̗͓̻͙͓̹͔͖͕̭͍̬͕̥̫͎̹̱͓̠͔̭̳͚̩̗̯̞̠͇̰̗̺̻̪̤̳̤͍̩͎̯̻͙͓̤̖̫͙͓̦͉̹̯̩̪̲̯̭̬̭̪̬̞̘̯̠̼̪̭͉̭̰̝̠͚͖̖̼͔̰̖͕̳̯̲̄̅͆̾̇́͆̑͌͒̎̚͜͜ͅͅͅh̶̛̜̳̺̝͙̹͌̌͊̉͊̈́̏̉̈́͐̽̅̀̀̓̎͆̔̓̆̀̒̓͂̆͐̌́̈́͊̈̏͂̑͋̽̂̈́̈́̆͊͆̐̾̿̈́́̚͘͘͝͠͝ḭ̶̡̢̢͕͚̳͓̫̤͖̝̻̗͔͈̠͎̣̘̯̳͇̙̘͔͓̻̞̜̭̰͔̍̌̂̈́̀̍̒̀̈̓́̀̇̾̔̈̽́͒͋́́͒̒̽̑́́̃͋̒̾̀͐̉̐̂̑͐̑̌̾͂̅̉̍̀̔̅͗̄͋͑́̉̂̀̓̅̈́̐͐̐̃͋͑͆͌̐́̈́̂̂̄̓̀̒̏̓͊̌͐͐̐͌̒͛͛̎̓͒̊̃̽̍̚̚̕͜͝͠͝ş̷̧̨̧̨̡̡̨̛̛̛̛͈͔̬̦̣͍̰̮̯̳̹̺̭̩̲͚̣̪̦̥͙̺͉͍̤̜͍̣̻͉̫̟̻̪̟̦̱͎̝̭͖͈̹̯̘̼̬̖̝̫͍̩̗̣̻͚̩͉̘̞̩̰͑̆̉̆͐͂̒̄͑̑̎̓͊͒̆̈́͊͌͗̉́̇̆́͆́̽̉̓͋͛̀͑̽̓̍́̽̍͌̆̾͂̈́̆̾̾̀̀̒̓͆̐̑̀̆͊́͋͒̏̓̚͘͘̚͜͝͠͠͝͝͠͝͠͠͠ ̷̢̨̡̨̡̢̡̨̛̥̮̩͖̥̱͎̖͙͓̹̹͙̖̗̯͖̲͇͕͉̫̪̩͇̜͖̞̻̤̱̜͕͎͖̤̹̬̝̘̟̠̖̱̰̠̝̭̥̺̦̹͉͖͍̱͚͕̥͙̠̯̹̯̤̺̘͔͇̗̰̯̣̭͎̜͖̰̭͇̟̞̪͖̞͔̣͚̝̜̖͎̳̠̼͚̜͚̈̑̒͌̈́̒̔̈̊̂̀̿̋̓̇́͛̐́̈́̈̔̄̿̉̆̆̔̓͋͌̑̽̏̄͛̿̎̆͑̏̆͐̀̃̽̀̈́͌̓̆̾̅̉̀̃̌̋̐͑̄̊̒̈̀̃̃̃́̏̃̑̑̔̈́̓̉̈͂͑̈́̏̀̍̃̍̐̇̈͌̃̈́̈́̂̂̐̓͋͂́̏̒͋̕̚͘̚̚̕͘̚͜͜͜͜͝͝͝͝͝͝ͅí̸̢̢̡̡̛̛̛͓̟͍̫̩̞͎͖̝̖͉̹̙̩̥̖̺̫̙̦͙̫͖̲̫̝͉̫̹̤̥͍̹̭̅͂̒̊͛̇̄̉́̍̇̓͑̿͆̀͊͐͗̒̊̿̆̈́̾͋̍̄̓͋̃̔͛͂̉̄͂́̋̌̋͋͒̓͊̓̈́̓̂̓̏̈́̍͊̆̓̐͊̓͆̽͌͘͘̚̚̕͜͜͜͠͝͝ͅͅş̸̢̨̨̛̛̯̮͇͇͙̫͚͚̠̦͚͈͍͓̯͙͙̳̮̤̮̟͈̣̺̈́̐̀̋̈́͒̋̈́̔͆̈́́̄̔̃̄̃̎̂̊́̕̚͠͝ͅ ̵̢̨̢̡̢̡̫̬̼̖͔͎̯̜̠͉̭͕̞͇͔̪̭͓͇͕̹̙̘̦͓͖̘͔̥̲͕͍̪̟̠̺̻͔̥̙͖̝̞͇̖̦̖͉̬͈̰̙̻̺̞͚͍̮͙̲̜͌̆͌̔̈́̂̇̿̍̆̏̿͑̀̆̔̎͐͑͆̓̈́̍̏̓̄͂̉͒̀͐̾̔̔̀̋̾̓̒͆͌̄̋̈́̈͋̄̀͒͛̾̉̀̓̾͒͑͂̏̆́̇́͛̒͑̉̿̇̽̌͆̌̈́̀̐̈́̃̈́̕̚͜͝͝͠͠͝͝͠ͅḿ̸̧̨̧̡̢̨̡̨̢̧̢̛̛̛̛̛̛̺̣̱̣̦̹̜̼̝͍̺̤̬̖̰̠̝̫̥̝̞͈̟̺̺̠̺̮̠͎̹͙̠͎͙̱̬͕̗̺͕̯̲̺̟͙͕̥̗̯̤̰̥̬͇̮̞̳͓̪͕̫̹͔̮̳͓̮̙͓̗͓̝̞̟̰̹͔̜͔̱͈̤̪̝̖̱̄̍̀̀́̓͊̔̽̀̉̏̂̊͊̒͛̋̓̆̾̈́̾̈́̄̿̑̀͊͊͌̌͐̓̎̒̔͂̈́̈́̆̀̔͑̈́̒̉̈̈̇̾̍́̂̒̂̈́̽͋̈̊̏͂̎̈́̂͌̍͛̿͊̔̀̉̎̒́̊̓̀͌͛̓̿́̀̅͆̾̚̚͘̕̚͘͜͠͝͠͠͠͝͝͝͝͝͝͠͝ͅỳ̷̡̨̨̨̢̛̛̻̣̭̘̱̲̙̺͖͓̖̫͙͓͓̲̞̩̜̦̖̭̩̭̟͚͈̮͔̱͚̞̝̝̤̰̙̲̻͕̪͉̪̻͇̟̺̪̻͕͎̻̝̫̰̥̲͖̺͉͈̳̟͇̻̬͉͔͙̰̰͎̞͍̜̬̩̽̀͂͐̊̈́̿̒͂̎̂̌͐̌̎̓͑͊͂̓̃͊̑̓̓͊̋̌̊̍͒̀̏̉̾̈̈́́͌̏́̌͆̎͗̆̏̄͌̅͑͂̔͑̈́͌̿͋͐̉̂͆̒͐̌̅̋͛̿̕̚̕̕̚̚̕͜͝͝͠͠͠͝͠͠͝ ̸̧̢̡̢̢̨̧̨̺̦̥͙͎͖̠͇̗̫̲̣̖̫̜̪̲̲͓̤̼̬̲͎̲̰͎̪͚͙̥͉̟̼̙͕̞̞̩͉̣̯̣͎͉̍̾̾͋̑̋̈́̈̀̓̊͂̈́̔̉̆́̈́̈́͌̏̽͆̍̋̄̿̿̎̏͌̕̚͘͠͠͠ͅͅs̷̢̢̝̬̙͎̫͎̖̤̿̓̎̿̄̆̾̂̀́̀̓̄͘͠͝ͅc̶̛̛̛͇̝͈͕̋͒͆̀͑̀͐̏̑͗͑̆̓̈̓̉͋͆̀̂̒̾͊̿̆̆̈̌͐̃̾̌͆̉͂̔̎̔̀̊̏̈́̀͋̈́̋̿͊͐̈̃̓̈́͗̇́̉̂̉́̄̿̀̈́̿̅͒̿̆̈́̄̃̀̍̽̃͐̓̀̀̔̋̈̀̏͑̊͑̈͛́̔̐̾͊͐̾̄̐̑̚͘̕̚̕̚͝͝͝͝͠͝ȃ̸̡̢̛̰̲͈͉͙̠̬͎̻͙̬̌̓̅́͋͒̿͋̌̎̆̅̾̀̏̎̌̃͂̂̓͛̽͛̂̃̓̊̇̂͛̄̃̆̓͗̈́̽͒̉͂̋́̀̋̿̇̑́̇̆͗̉̃̌͘̚̕̚͠͝͝͝͝ȑ̴̨̢̡̖̰̪͈̳̼̼͉̹̮̥̖̬̣̝͉͎͓͎̱̻̖̫͓̬̮̼̰̞͍̹̯̯̤͍̤̞̖̯̼͎̠̼͓͖͙̯͈̩͈̟̻̠̫͚̝͙̯̠̯̱͚̹̘̹̭̞̠̘͎̺̲̳̩͇͓͙̔̓̄͆̄͛͗́̓̄͆̃̑͘͜͜͠͠ͅͅͅͅͅͅͅͅͅŷ̵̧̧̨̡̢̢̨̧̡̦̼͓͎͎͇̩̠̠̥͎͈͍̹̭̪͉̭̳͉̜̖̭̙̯͙̦̣̳̫̠̜̲͙̟͈̜͕͈̟͈̺̜̩̰̻͍̰̺̗̲̱̫̼̥̥̱͉̱̤̙͇̠̝̞͖̗̤̱̙̼̻̬̭̹̻̭̼̣̩͕̮̹̬̭̫͈̻͇̜̫͈̦͚̳̠̟̩͔̠̣̖͕̩̊̀̈́̏̉̇̎̈́̎̈́̐̔̄͆̀͑̈́̎̾͒̀̒͊̅̀̅͂́̈͑́̑́͋̂͗̇̔̍͐̂̉̌́̅́͂̓̅̒̽̈́̒̂͂̈̄̂̈́̈́̋̆̉́́̇̽͐̓͐̕̕̕̕͘͘͜͜͜͜͝͝͝͝͝͝͝ͅͅͅͅͅ ̵̧̨̢̨̝͎̗̺͕̖̻̳̱̦̩̰͍̟̬͙̗̰̠͉͚͚͖̮͔̤̞̳̰̯̭̦̲̭̳̱̤̅͑̒̇̀̀͒̎͗̎̆̋̈́͐͜͠ͅt̶̨̢̨̧̧̡̛̛̪͖̱̱̠̬̬̺͈̱̹̩̮͕̮͕̻̫̗̙͍̝̺̳̦̮̪̘̱͚̣̪̰̠͍̠̣͓̑̏̄̋̇̎͌͗́̏̾͗̀̂͗͌͒̑̈̊̒̈́̊̔̌͗̋̆̊̽̍̅̏̑͗̂͊͆́̂͌̂́̊̀̓̆̓̆̒͌͑́͆̉́́̋̊͗͊͊̒͂̽̎͂̈́́̂̌̈́͑͒̈́̏͘͘̕̕̚͘͜͝͝͠͠͠͝͝ͅͅę̵̨̡̡̢̮͍̭̳̳̟̙̝̤̭̪̹̝̣̜̹̭̫̗͉̻̬͇̦̟̪͕̳̤̺̗̲̻̙̪͑͊̇̉͊̊͛̌͌́̀͊͋̐̕̕̚ͅͅx̸̧̡̡̡̢̹̩̞͍͕̲̤̟̣͖̗̞̖̭̙͇͕̰̝̰̰̤̬͈̺͔̤̫͈̞̲̞̮̼̥̜̮̣̤̝̠̯̖̮̖̝̯̳̝̠̫͎͚̘̫͙̟͑͋̎͒͑͐͂͜͜͜͜͜ţ̸̡̧̡̧̧̡̨̡̛̙̠̲̠̹̺͚̙̙̲̼̦̲͙͉͎͚̺̰̣̮̹͎͓̖̤̫̙͕̻̗͚̹̪̺̤̞̖̖͍̝̣͖̜̘̬̫̳̣͔̦͚͚̰͙͔͇̝͇̗̹̥͈̤̣͎͙̗̮̹̬̦͎̦̮̟͖̟̜̳̩̻͍͉͙̰̜̰͓̗̱̫̪̝͕͕̰̲͔̥̦̙̺̟̜̹̲̦̲̺̽̋̓͒̃͛́̆͗̊̀̌̒́̓͆̄͛́͊̿̌̾͐̿̐̃̍̆̈̈͗̒̆͒̅̈̍̓̓͂͗͒̂̃͌̊̅͌̅̒̑͛̾̆͑̓̉͌͌͛͋͊̉̋͌̊̃͊͐̾̐̄̉̈́͆̐̎̓̉̎̈́̈́͊̍̒̕͘̚̚̚̕̚͜͝͝͝͝͝͠͝ͅͅ ̵̡̨̢̧̨̢̢̧̧̧̧̛̛̮͉͍͙͔̜̜̗͚̼̩̩̼̖͓͚̪̻̣͖͙͉͎̪͍̖̫̙͍͇̼̪͔͚̻̪̭̥̬͕̤̳̯͕͙̟̠͚͈̜̜̜̪̻̭̮͓͖̠̜̟̗͍͙̭̳͍̮͕͇̬͚̟͇̣͔̘̰̳͚̰̭̱̱͍̬̗̹̮͎̘̉͐̂̃̊͐̅̅̅̂̃̅̿̇͂͂͐̈́̀͒̃̇͛́̀́̂͛̿̇͐͒̒̍͗͛̈́͐̾͌͐̔̇́̓̒́͂͊̄͒͋̾͆̊̆̆̊̇̌͆́̒͗̋̆̋̈́͆̅̿̉̕̕͘̕͘͜͜͜͝͝͝͠͠͝͝͝ͅͅǎ̶̡̡̡̨̨̢̧̡̨̨̨̧̡̧̢̨̨̢̛̛̺͎̳͙̥͎͓̭̪̬̹̖̳͖͓͇͍̩̹͈̩̝̦̰̼̻̱͇̰̲̹̰̙̱̺̤̭̪̺̯͙͍͕̦̜͓͇̣̖͙̖̞̳͈͈͕̞͉͔̜͉͍͙̯̩̪̮͈̼̞̣͚̙̻͕̰̟͕̗̬̫̞͍̭̬̮̥̥͈̱͖̩̣̖͖̭̟͍̺̘͊̿͑͛͑̌̉͋̅̓̂̄͊̈́̀̀̆͛́̈̆͆́̇̂̊͂͌̽́͑̄̃̈̄̑͊̊̂͗̾̈́̅̑̒̾̀̄̋̾̉͂̽̇͊̍̓̇̓̃̕̚̚̚̚̕̕͜͜͝͝͝͝͝ͅḩ̶̨̛̞̝̜̥̖͚̼̱͙͕̬͕͓͚̦̼͚͖̣̭̥̯̞̈́̌̑̓̉̓̔̃̂͊͒́̑̌̀̃̑̓̒̉̑̔͛̇͘̕͘͘͜͝͠͠ĥ̶̢̨̢̨̢̧͙̜̹͎̮̜̻͈̰̻̩͓̙͖̠̰̯͖̻̯̙͚̻̭̖̝̤̤̙̞̹̣͖̠̫̖̠͓̳̰̭̬̺͈̳̗̱̬̱̟̬͚̬̩̺͍̜͓͔͎̞͕̠̆̀̋̌̈́͐̍͗͑̀͒̀̀̈́͋̎̅̄̆̓́̄̍͐͛͊̐͐̌͐̇͋̒̃̄̃̔̌͊̚̚̕͜͜͝͝͠͝ȟ̶̢̡̧̢̢̛̩̙̪̺͇̲̯̰̖̬̬̯̩̗͇͍͓͈͔̜͓̪̺̣̰͈̣͙̟͚̣̺̝̫̠̤̞̻̺͉̯͖͓͍͔̣̭͇̪̟̗̩̣̩͇͇̱͖̮͔̗͙̥̗͔̗̤̬̱͖̪̪̺̻̭̯̩̰̦͉̲̙͈̝̝̥̦͓̼̣̟̝̘̥̠̹̠͑́̀̌̾͐͋͊͆̋̀̆̋̍́̽͋́̉͋̒̒͋̓̈́̈́͛͑̅͗̓̋͛̂̏̈͂̉̓̏̌̾̋̄̋̊̈̓̊͂͗͛̋͌̉̽͑̒̄͊̏̔͑̿̽̌̃̔̍̉̉́̎̾̒͛́̾̈̑́̐́̈́̈́̋͗̃̒̏̇͒̑̌̊̒̃̀͒͆͒͐͊̀̌͒̀̋̓͂̈̀̈́͘̕̕̚͘̕̚͘͜͜͝͝͝͝͝͠͠͝͝ͅͅḣ̶̡̧̨̢̡̡̨̧̨̛̛̛̛̛̛͖̱̗͚͖̩͙̩̞̮̙̦͉̩͉̙̥̱̹̞̻̞̗͚̫͕̯̖͕̳͈̜̗̳͎̟͇̦̹͖͈̝̥̪͕̩̘̙̹̦̼͎̲̘̱̟̣̻̝̩͕̺̲͚͓̹̞̦̩̲̩͙̠̩̫̪̫̣̜̼̘͈̘̰̞̺̪̪̻̗̗̽͒̃͊̋͛̎̀̃̓͒̅̔́̈́́̅̐̔̋́̍̈́̏̀̒̿́̈̄̂́͆͂͌͋͊͌͛̉̆̽̑̐͋̋̐̍̃̅̽̏̄̀̑͛̿̏̈́̎̄̏̾͆̑̌́̈͒̃̿̄̿̀͛̎̊͋͑̂̈́̈́͛͛͋̋̉͐̀̔̃͆̏́̿͋́̃̽́̉́͘̕̕͘̕̚̚̕͘͜͜͠͝͝͝͝͠͝͠͝͝͝ͅh̵̢̡̨̨̨̧̢̧̧̡̧̛̟̪͓̪̤͇̟͕̞͔̺̳̥̖̘̻̤̝̺̫̪̹͙̙͚̺̳̩̮̗̤̱͚͕̜͎̰̞̼͕͎̱̩͕̜͍͇̰̜̞͍̠͚̜̘͎̘̪̟͉̞̙̞̦̰̭̩̦̞͍͙͇͇̖͓̤̝̗̱̞͙̖̹̙̳͈̘̭̣͔̠͍̫̣͓̻̲̘͉͓̤͓̠̮̻͚͔̊̇̌̒͋̄̅̿͋͌͋̑́͗̊̀̈́̀͋̍̾̉̈́̋̀̅̀͋̎̋̾̉̓́̈́͗͐͋̚̚͜͝͝ͅͅͅḩ̸̢̝̜͈͈̖͙̟̝̲͈͚̪̥͈̙̬̮̰͔̱̮̪͙̉͗́̓̆͑̌̌̃̔̎̌̀̓́͊̔̅̄̌̾̾̍̓̓̑̄̅̌̊͐̂̚͜͜͜͠͝͝h̴̢̨̨̢̧̨̨̢̨̧̧̨̧͍̲͇̮̻͙̜͉̫̪̖̟͖͈̳̼̜͈̼͕̲̜̙̭̯̱̠̲͇̤̻̹͙͇̻͍̘̺̖̮͍̝̟̘͓͇̠͔̮̥̻̗͚̲͚̦̝̻̻̳͉̼̩͙̘̺̰̣̻͎̠̼̯̫̰̗̩̰̳̮͔̱͙̜̖͇͔͇̜̲̜̜̘͓̻͈͎̺̹̦̪̩͖͓̠̼̺̻̲̫͇̘̬̬̖̓̍ͅḫ̴̨̛̛̛̛̹̝͕̮͉̗̺̦͙̮̦̺̮͚͍͇̣̭̤̺̯̯̺̬̮̗̹̻̬̰͓̗͖͇̮̰̬̦̪̜͎͉̭̱̹͙̠̝̥͎̦̥̺͕̳̠̭͇̔͑̉̈̌̈́̑̂̌͂͑̄́̀̓̌͛̍͋̀͂̀̉̓̾͋͒̅̀͌͂̂̀̃͗͆̓͛̇̽͐͐̄̍͗̌̑̈́̏̾̈́͐̈̄̉́͑̊̋͂͒̈́̎̓͑̑́̔̀͛̉́̆͋̾͐͊́͑̎̂̽̚̚̚͘͘̚̚͜͠͠͝͠͠͝͠͠͝͝ͅh̴̢̡̨̢̨̨̡̛̛̛̛̗̖͚̫̰̺̬͚͇͖̻͉̻͍̰̲͓̼̬̝̬̻̲̝̰͖͕̯̜͙͖̙̺̖̫̫̺̬̻͔̥̩̜̮̺͚̟̭͓̬̲̳̪͓̫̭̼̏̈́̈̃̑̇̅͊́͑̏̐͒̓͗͛̍̀͌́̏̔̆̑̊͐̽̌͋͋͂̋́̿͊̓͗͂̽̏͗̓̓͌̔̉͌͌̾͑̋̽̇̐̔̀͒͒̾̔̐̈͛̌̀̂͐̽̀̽͂̃̆̈́̋̒̈́̐̆͐̉͋̌͘͘̕̚͜͝͝͝͝͝͝͝͝͝͝h̶̨̡̧̧̧̨̨̡̧̛̛̛͖̞̱̘̭̜̰̞̘̩̝̣̰̭͉͙̪̝͔̼̮͓̥͓̪̣̝̞̹̹͇̟̲̩̻̯̖͕̫̳̺̘͕͚̠̮̹̮̗̹͇̻͓̣͖̘̮̩̞̙̝̭͍͎̳͈͇̫̞̀̏͌̀̌̽̄̀̃̋͒́̾͗͊̋̃̈́͗̌̋͂͑͒̓͊̈́̇̀͂̈́͂͆̄̈́̆͑̋̈̒̃͆̀͒͂̽̊̓̒̈́̿̋̈́́͒̓͑̒̐͛̀̄͑̓̅͂͛́̒̈́̇̈͌̌͋͋̑̅̏̽̚̚͜͝͠͝͝͝ͅͅh̸̡̡̢̡̡̧̛̗̬̣̤͓̹̻͚͕̭̺͓̳̟͚̭͖̼̩̳̼̹̳͈̳̼͕͎̘̙͙̞͉̟̠͖̻̮̖̼͔̗͉̩͈̱̠̥̱̲͎͚̲͉̣͖͙̜̤̩͖̝̥̑͆̒̀͌͒̔̌͊͊̌̕̕͜h̴̡̨̢̧̢̢̧̨̤̮̼͕͖̜̼̙̼̼̜̯͚͙̮̩͈̗̟̮͙͙̹̘̥͖͙͕̰͓̹̻̯̭̘͉̺̻̤̘͈̹̺̥̣͍̝̹̯̦͚̱̯̝̻͉̝̦̜͈̪̟̥̮̗̠͙̦̥̉͗̈̎͗́̋̀̅́̓̂̍̉̒̈́̄͊̂̾̇͒̈́͛̓̋͂́̈͆̅̌̋̓͐̍̓͑͊͗͑̊̊̎̈́̎̓͊̍̓͑͂̒̄̎̓̓̓̑͑͑̅̈͆̀̑́̽͆̆̈́͑̈̓̐̄͘͘̕͜͝͠͠͝͝h̷̢̧̨̡̢̡̢͎̭̮͓̠̤̮̜̭͍̯͔͍̖̠͚̬͎̻̥̟̖̞͉͇̟̦̠̙͕̣̼̜̤͓͎̠̹͉͉̟̻͕̻̘̯̲̻̖̪̣̼̝͎̩͚͍̠̪̦͍͓̩̫̰̖̙͎͔̗̗̼̗̙̫̺̺̺͇͎͎̲͊̑̎̆͛͜͜͝ͅͅh̷̨̡̡̢̡̧̧̧̧͖̱̫̫̰̺͖̫͔͎̭̜̰̖̤̞̗̘̝̩̜͖̮̲̱̣͓̘̠̭̹͕͉̞̗̪̼̮̹̦̯̥̩̼̟̝̲͉̲͔̹̺̜̯̖̠̖͚̤̰̬͈͚̼͔̞͎̼͇̬̘͖̩̜͓́͜͠ͅh̴̡̨̢̨̧̛͙͉̯̩͉̳̞͍̖͓̫̟̺̦̙̥̭̦̬̦͕̙͎̫͈̯̝͍̙̬̟͎̯̮͇̺̳͇̩̬̥͎̱̝̭̜̻̳͎̪̑̒͗̓́͐̐̇͐̍͛͗̀̎̄͋̀̄̉̔̽͊̐́̂̀̒͆͗͑̑̊̀̀̊̌̿̀́́̉̋́̄̐̍̌͋̐̈́̽̓̓̅̇̍͂͐͋̒̚̕͜͜͠͝͠͝͝h̷̡̡̛̥̭̩̙͇͓̣̜̺̼̖͓̩̗͖̖͚ͅh̷̡̧̡̡̡̧̨̢̢̨̨̢̡̧̧̗͕̥͕̖̹͇̳̻̟̖̘̥͙͚̯̺͇͓̗͕̪͎̰̺̲̞̼̰̹͕̹̠͚̻͍̺͈̪̱̙̦͇̰̼͍͎͍͇̰̳̼̣̟̹̩̹̣̗͉̮͕̱̻̙̘͓͓̼̬͇̗͇̗̬̰͎̤̳̳̩̝̗̱͎̮̲̖̜̩̰̮̯̯̰̳̫̪̲̘̪̘̩͇͇̠̍̏̐͊̎̍̾̀̚̕͜͜͜͜ͅͅh̵̨̡̨̛̛̦̦͙͔̣̫̞̱̰͔̘͎̬̻͉̺̺͇͎̣̻̗̘̼̹̺̯͈̰̗̗̩͙̼̟͇͇̯̬̠͙͙̩̱̖͑̏́̈́̅̆̔̾̆̎̍̍̈́̇̇̓̈́̐̈́̇̿̋͌́͑͛̐̆̌̐̇͗̂̉̀̿͂̿̃̅̈̈́̆̃̀̓͂͋̋̅̀̓̾̏̅̈͑̃̿͑͌͒̿͋̄̈͋̓̏̓̒̓̌̆͗͆̈̑͒̈̽̀̈́̽̾͗̓̈́̃͘͘̕͘͝͝͝͠͝͝͠ͅͅͅͅh̴̨̡̧̡̧̡̯͖͉̳̙͓̺͖͈̮̱̗̹͔̲̳͔̭̩̹̝̳̩̳̘͚͙̘͕̥̗̞͖̼̣͎̠̗̯̣͚͕̲̠̹͎̱͕͎̲̝͍̤̘̞̟̗͈͖͚͔͉̗̖͇̗͔̙̣̺̀̈́͊̾̉̎͐͌͊̆̾̌̋̔͊̍͑͐̑̂̇͒͗͗͐̌̒̉͆̑̀͐̀͋̊̚̚̕̚͝͠͠͝͠͝ͅͅ',







    // scary... but still ones i added
    "GMRT? more like ICUP. #OWNED",
    '<span style="color: rgb(255, 113, 160)">i do already have a link on the front page... but like... <a href="https://kayladotcom.org" target="_blank">kayladotcom.org</a>.... -kayla</span>',
    'home of the go dot diddy masters',
    'bruh meme',
    'poop mode: <span style="color: red;">OFF</span>',
    'press ctrl+p',
    'ay, <a target="_blank" href="https://api.donaldani.org/philads/submit.html">submit an ad</a>, why dont ya?',
    'be a pal, <a target="_blank" href="https://api.donaldani.org/philads/implementing.html">support philads</a>',
    'now with lerping functionality',
    'would you still love me if i was <span style="color: #93C44D">Made With GameMaker: Studio</span>',
    'the only portfolio website with an API backend',
    'fart mode: <span style="color: red;">FALSE</span>'
]

var hoversound = document.createElement("audio")
hoversound.src = "/shared/sound/hover.ogg"
hoversound.volume = 0.4
document.body.appendChild(hoversound)
class TopbarItem extends HTMLElement {
    connectedCallback() {
        const img = this.getAttribute("img")
        const link = this.getAttribute("link")

        let ael = document.createElement("a")
        ael.href = link
        if(!localStorage.getItem("seenpagebetween")) {
            ael.addEventListener("click", function(e) {
                let chance = 1/50
                let rolled = Math.random() <= chance

                if(rolled) {
                    window.open("/pagebetween", "_blank")
                }
            })
        }

        ael.addEventListener("mouseenter", function() {
            hoversound.currentTime = 0
            hoversound.play()
        })
        
        let imgel = document.createElement("img")
        imgel.src = `/shared/img/socials/${img}.gif`
        imgel.className = "topbaricon"
        ael.appendChild(imgel)

        this.appendChild(ael)
    }
}
customElements.define("topbar-item", TopbarItem)

class TopBar extends HTMLElement {
    connectedCallback() {
        this.outerHTML = `
        <div class="topbar" id="topbar">
            <div class="topbaricons" id="topbaricons">
                <input type="checkbox" id="hamburgerbutton">
                <label id="hamburgerlabel" for="hamburgerbutton"><img src="/shared/img/socials/hamburger.gif"></label>
                <div id="realicons">
                    <div id="sitelinks"></div>
                    <div id="sociallinks"></div>
                </div>
            </div>

            <div class="scrollingcontainer">
                <marquee id="marq" scrollamount="8">
                    frick
                </marquee>
            </div>
        </div>
        `

        let marq = document.getElementById("marq")
                    
        let topick = Math.floor(Math.random() * canpick.length)
        let picked = canpick[topick]
        marq.innerHTML = picked
    }
}
customElements.define("top-bar", TopBar)

var style = document.createElement("link")
style.rel = "stylesheet"
style.href = "/shared/css/topbar.css"
document.head.appendChild(style)

let topbar = document.createElement("top-bar")
document.body.prepend(topbar)

let sitelinks = document.getElementById("sitelinks")
let sociallinks = document.getElementById("sociallinks")

for(entry of toadd) {
    let item = document.createElement("topbar-item")
    item.setAttribute("img", entry.img)
    item.setAttribute("link", entry.link)

    if(!entry.social) {
        sitelinks.append(item)
    } else {
        sociallinks.append(item)
    }
}

document.documentElement.lang = "en" // zalgo text makes it think its vietnamese