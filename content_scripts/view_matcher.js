let seen_videos = ["MBXrbIx5RlI"];


function waitForEl(el) {
  return new Promise((resolve, reject) => {
    const intervalId = setInterval(() => {
        let queried_element = document.querySelector(el);
        if (queried_element) {
            clearInterval(intervalId);
            resolve(queried_element);
        }
    }, 500);
  });
}

waitForEl("#primary").then((el) => {
    check_videos(el.querySelectorAll("ytd-video-renderer"));
});

waitForEl("#top-level-buttons-computed").then((el) => {
    add_seen_button(el);
});

const check_videos = (elements) => {
    Array.from(elements).forEach((el) => {
          let video_thumbnail = el.querySelector("#thumbnail");
          if (video_thumbnail == undefined || video_thumbnail == null) {
              return;
          }
          
          let element_href = video_thumbnail.getAttribute("href");
          if (element_href == null || element_href == undefined) {
              return;
          }
    
          if (seen_videos.filter(video => element_href.includes(video)).length > 0) {
             el.setAttribute("style", "display:none;");
          }
    });
};

const add_seen_button = (parent) => {
    let button = document.createElement("button");
    button.onclick = () => add_as_seen("test");
    button.textContent = "Guessed";
    button.setAttribute("style", "padding: 9px;border: none;margin-left: 9px;border-radius: 15px;cursor: pointer;font-size: 1.5em;font-weight: 400;color: #f1f1f1;background: rgba(255, 255, 255, 0.1);");
    parent.appendChild(button);
};

const add_as_seen = (link) => {
    console.log(link);
};