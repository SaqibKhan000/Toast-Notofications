let notificationDiv = document.querySelector(".notifications");
function message(txt){
    let boxDiv = document.createElement("div");
    boxDiv.classList.add("box");
    boxDiv.innerHTML = txt;
    notificationDiv.appendChild(boxDiv);
    if(txt.includes("error")){
        boxDiv.classList.add("error");
    }else if(txt.includes("Invalid")){
          boxDiv.classList.add("invalid");
    }

    setTimeout(() => {
          boxDiv.remove();
    }, 5000);
}