function cardcreator(tittle,cname,views,published,time,thumbnail) {let viewstr; if (views>1000) {viewstr=views/1000+'k'}    

else if (views>10000) {viewstr=views/10000+"k"}
else if (views>100000) {viewstr =views/100000+"m"
    
} else {viewstr=views
    
}
let code=` <div class="card">
            <div class="image"> <img
                    src="${thumbnail}"
                    alt="">
                <div class="duration">${time}</div>
            </div>
            <div class="text">
                <h1>${tittle}</h1>
                <p>${cname}.${viewstr} views.${published}</p>
            </div>

        </div>`
        document.querySelector(".containar").innerHTML+=code
        //  = means add the particular thing + mean add it to its exisisting value
    
}
cardcreator('SIGMA WEBDEVELOPMENT|TUTORIAL 1','CodeWithHarry',70000,'3 month','19:00','https://i.ytimg.com/vi/tVzUXW6siu0/hqdefault.jpg?sqp=-oaymwEnCNACELwBSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLDf-xrqgUw55JSfKsoykKVhngkzRA')
cardcreator('javascript|tutorial 74','CodeWithHarry',100,'5 month',"40:00",'https://i.ytimg.com/vi/CO_DAXswOrc/hqdefault.jpg?sqp=-oaymwEnCNACELwBSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLAbDeaG5nlgOfmj0aGOejvuL6680Q')