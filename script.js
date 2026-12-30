let color=["green","orange"]
let index=0;
function changecolor(){
    document.getElementById("camera").style.color=color[index];
    index++;
if(index>color.length)
 {
    index=0;
 }       
}