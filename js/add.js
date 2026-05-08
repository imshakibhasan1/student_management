
// Part 1 add values into a local storage 
document.getElementById('add').addEventListener("click",() => {
    let name = document.getElementById("nameInput").value;
    let email = document.getElementById("emailInput").value;
    let phone = document.getElementById("phoneInput").value;
    let key = document.getElementById("key").value; 

   let students = JSON.parse(localStorage.getItem("students")) || {};
    let record = {
            name: name,
            email: email,
            phone: phone
        };
    students[key] = record;
     
    
    localStorage.setItem("records", JSON.stringify(students));
    console.log(students);
});

