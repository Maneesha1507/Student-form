function save(){
    let name = document.getElementById("name").value;
    let age = document.getElementById("age").value;
    let course = document.getElementById("course").value;
    let email = document.getElementById("email").value;

    let gender = "";
    let g = document.getElementsByName("gender");
    for(let i=0;i<g.length;i++){
        if(g[i].checked){
            gender = g[i].value;
        }
    }

    if(name=="" || age=="" || gender=="" || email==""){
        alert("Please fill all details");
        return;
    }

    let table = document.getElementById("table");
    let row = table.insertRow(-1);

    row.insertCell(0).innerHTML = name;
    row.insertCell(1).innerHTML = age;
    row.insertCell(2).innerHTML = course;
    row.insertCell(3).innerHTML = gender;
    row.insertCell(4).innerHTML = email;
    row.insertCell(5).innerHTML =
        "<button class='delete-btn' onclick='del(this)'>Delete</button>";

    document.getElementById("name").value="";
    document.getElementById("age").value="";
    document.getElementById("email").value="";
}

function del(btn){
    btn.parentNode.parentNode.remove();
}