let employe = [];
let idEmploye = 1 ;
let isUpdate = null ;
let form = document.getElementById("form");
let fullname = document.getElementById("fullname");
let email = document.getElementById("email");
let dob = document.getElementById("dateOfBirth");
let position = document.getElementById("position");

let errorfullname = document.getElementById("error - fullname");
let eroremail = document.getElementById("error - email");
let errordob = document.getElementById("error - dob");
let errorposition = document.getElementById("error - position");
let tbodey = document.getElementById("tbodet");
let footer = document.querySelector(".footer");
let badge = document.querySelector(".badge");
let title = document.querySelector("#maintitle");

let render = () => {
    let tr = document.createElement('tr');

    let tremp = "";
    employe.forEach((e) => {
        tremp += `
            <tr>
              <td>${e.id}</td>
              <td>${e.fullname}</td>
              <td>${e.email}</td>
              <td>${e.dob}</td>
              <td>${e.position}</td>
              <td><button class="btn1"> sửa</button> <button> xoá</button></td>
            </tr>`
    });
    tbodey.innerHTML = tremp;
}