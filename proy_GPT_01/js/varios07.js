document.getElementById("myBtn").addEventListener("click", cambiaimagen);

function cambiaimagen() {
document.getElementById("img_ini").src = "/static/images/magic_cuad_fw.jpg";  
}

function cambiaimagen1() {
if (x===1) {
    x=x+1;
    document.getElementById("img_ini").src = "/static/images/magic_cuad_fw.jpg";  
  } else {
	document.getElementById("img_ini").src = "/static/images/foto_2.jpg";  
  }
}



function cambiaimagen2() {
if (x===6)	{
	x=1;
} else {
	x=x+1;
}

if (x===1) {
    document.getElementById("img_ini").src = "/static/images/foto_1.jpg";  
}

if (x===2) {
    document.getElementById("img_ini").src = "/static/images/FW.jpg";  
}

if (x===3) {
	var a1="/static/images/BI.jpg";
    document.getElementById("img_ini").src = a1;  
}

if (x===4) {
    document.getElementById("img_ini").src = "/static/images/CRM.jpg";  
}

if (x===5) {
    document.getElementById("img_ini").src = "/static/images/foto_2.jpg";  
}


}
