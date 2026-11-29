const inp = document.getElementById("searchinp");
const go = document.getElementById("searchbt");
const box = document.querySelectorAll(".persona, .person");
const ret = document.getElementById("rtn_n")

if(go && inp){
    go.addEventListener("click", function(){
     const query = inp.value.toLowerCase().trim();
     box.forEach(function(card){
       const get_n = card.querySelector(".name");
       const get_p = card.querySelector(".position");

       let n_check = "";
       let p_check = "";

       if(get_n){
        n_check = get_n.textContent.toLowerCase().trim();
       }
       if(get_p){
        p_check = get_p.textContent.toLowerCase().trim();
       }
       const check = n_check.includes(query)||p_check.includes(query);
       if(check){
        card.style.display = "";
       }else{
        card.style.display = "none";
       } 
       ret.style.display = "inline-block";
       if(ret){
        ret.addEventListener("click",function(){
          card.style.display = "block";
          ret.style.display = "none";
        })
       }
     })
   })
}