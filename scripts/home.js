console.log("HI HI HI HI HI <3 :3 heheh mrow")

document.addEventListener("DOMContentLoaded", function(e) {

    const reqURL = "https://api.rss2json.com/v1/api.json?rss_url=" + encodeURIComponent("https://www.youtube.com/feeds/videos.xml?channel_id=");

    async function loadVideo() {
        const iframe = document.getElementById('latestVideoEmbed');
        const response = await fetch(reqURL + iframe.getAttribute('cid'));
        const data = await response.json();
            let videoNumber = (iframe.getAttribute('vnum') ? Number(iframe.getAttribute('vnum')) : 0);
            console.log(videoNumber);
            let link = data.items[videoNumber].link;
            let title=data.items[videoNumber].title;
            id = link.substr(link.indexOf("=") + 1);
            iframe.setAttribute("src", "https://youtube.com/embed/" + id + "?controls=0?autoplay=1");
            iframe.parentElement.querySelector("#video-title").innerText = title;
    }

    loadVideo()

});


