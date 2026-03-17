const btnElement = document.querySelector("#btn");
const inputElemnt = document.querySelector("#input")
const hendClick = () => {
    console.log("clicktest");
    
};

// lắng nghe sự kiện 
btnElement.onclick = () => {
    console.log("clickme");
    
};

// lắng gnhej sư kiện cách 3
btnElement.addEventListener("click", (envent) => {
    console.log("clickkkk",envent.target);
    
});
inputElemnt.addEventListener("input",(evnent) => {
    console.log("input",envent.target);
    
});
