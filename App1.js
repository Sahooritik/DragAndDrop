let btn = document.querySelector("button");

let todo = document.getElementById("todo");

let defaultName = "New Task...";
let count = 0
btn.addEventListener("click", () => {
  let card = document.createElement("div");
  card.className = "card";
  card.id = "card"+(++count)
  card.innerText = defaultName;
  card.contentEditable = true;
  card.draggable = true;

  todo.append(card);

  card.addEventListener("click", (e) => {
    
    if (card.innerText == defaultName) {
      card.innerText = "";
    }
  });
  card.addEventListener("click", (e) => {
    let id = card.getAttribute("set_id");
    if (id) {
      clearTimeout(id);
    }
  });

  card.addEventListener("blur", (e) => {
    if (card.innerText.trim() == "") {
      let id = setTimeout(() => {
        card.remove();
      }, 3000);
      card.setAttribute("set_id", id);
    }
  });


  card.addEventListener("dragstart",(e)=>{
    console.log("drag has started")
     e.dataTransfer.setData("text", card.id)
    card.style.opacity=0.5
  })

card.addEventListener("dragend", ()=>{
        console.log("drag has ended")
         card.style.opacity = 1
    })



let dragEvents = ["dragover","dragenter","drop"]
 
let columns = document.querySelectorAll(".column")
for(let de of dragEvents){

    for(let col of columns){
        col.addEventListener(de,(e)=>{
            e.preventDefault()

            if(de=="drop"){
               let idOfCardDropped = e.dataTransfer.getData("text")
               let cardDropped = document.getElementById(idOfCardDropped)
               col.append(cardDropped)
            }
        })
    }
}
});
