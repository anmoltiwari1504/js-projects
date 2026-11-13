const form = document.querySelector('form');
form.addEventListener('submit', (e) => {
  e.preventDefault(); 

  const Name = document.querySelector("#input1").value;
  const email = document.querySelector('#email').value;
  const phone = document.querySelector('.phone').value;
  const company = document.querySelector(".inp").value;
  const companySize = document.querySelector(".size select").value;
  const industry = document.querySelector("#Industry").value;
  const budget = document.querySelector("#budget").value;
  const goal = document.querySelector(".text").value;
  const error = document.querySelectorAll(".error");

const nameerror = error[0];
const gmailerror = error[1];
const numbererror = error[2];
  

const interests = [];
document.querySelectorAll('.inputt:checked').forEach((box) => {
  interests.push(box.parentElement.textContent.trim());

})
  let isValid = true;
  if (!Name) {
    nameerror.style.display = "block"
    isValid= false
  }
  else {
    nameerror.style.display = "none"
  }
  if (!email) {
    gmailerror.style.display = "block"
    isValid = false;
  }
  
  else {
    gmailerror.style.display = "none"
  }
  if (!phone) {
    numbererror.style.display = "block"
  isValid = false;
  }
  else {
    numbererror.style.display = "none"
  }
  if (!isValid) return;
  const formData = {
  Name,
    email,
    phone,
    company,
    companySize,
    industry,
    budget,
    interests,
    goal,
  }

let allData = JSON.parse(localStorage.getItem('marketingForms')) || [];

allData.push(formData);

localStorage.setItem('marketingForms', JSON.stringify(allData));
alert('form submitted successfully');
  form.reset();
})
