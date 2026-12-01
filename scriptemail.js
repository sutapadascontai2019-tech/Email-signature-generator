//=========================
// Hide Preview & Copy Button
//=========================
const preview = document.getElementById("signature");
const copyBtn = document.getElementById("copyBtn");

preview.style.display = "none";
copyBtn.style.display = "none";

//=========================
// Image Preview
//=========================
const profileImageInput = document.getElementById("profileImage");
let imageData = null;
profileImageInput.addEventListener("change", function () {

    const file = this.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = function (e) {
        imageData = e.target.result;
        document.getElementById("previewImage").src = e.target.result;
    };

    reader.readAsDataURL(file);

});
window.addEventListener("load",function(){
const savedImage=localStorage.getItem("profileImage");
if(savedImage){
    document.getElementById("previewImage").src = savedImage;
}
});

//=========================
//Generate Signature
//=========================

function showError(fieldId, errorId, message) {
    const field = document.getElementById(fieldId);
    const error = document.getElementById(errorId);

    error.textContent = message;
    error.style.display = "block";

    field.classList.add("input-error");
    field.focus();
}
//=========================
// Remove Error While Typing
//=========================
function clearError(fieldId, errorId) {

    const field = document.getElementById(fieldId);
    const error = document.getElementById(errorId);

    field.classList.remove("input-error");
    error.textContent = "";
    error.style.display = "none";
}

// Name
document.getElementById("name").addEventListener("input", function () {
    clearError("name", "nameError");
});

// Designation
document.getElementById("designation").addEventListener("input", function () {
    clearError("designation", "designationError");
});

// Company
document.getElementById("company").addEventListener("input", function () {
    clearError("company", "companyError");
});

// Email
document.getElementById("email").addEventListener("input", function () {
    clearError("email", "emailError");
});

// Phone
document.getElementById("phone").addEventListener("input", function () {
    clearError("phone", "phoneError");
});

// Website
document.getElementById("website").addEventListener("input", function () {
    clearError("website", "websiteError");
});

// Address (Textarea)
document.getElementById("address").addEventListener("input", function () {
    clearError("address", "addressError");
});

// Profile Image
document.getElementById("profileImage").addEventListener("change", function () {
    clearError("profileImage", "imageError");
});
let arr=[];
function generateSignature() {
   let isValid = true;
    
      // Clear previous errors
    document.querySelectorAll(".error").forEach(error => {
        error.textContent = "";
        error.style.display = "none";
    });

    document.querySelectorAll("input, textarea").forEach(field => {
        field.classList.remove("input-error");
        
    });


    const name = document.getElementById("name").value.trim();
    const designation = document.getElementById("designation").value.trim();
    const company = document.getElementById("company").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const website = document.getElementById("website").value.trim();
    const address = document.getElementById("address").value.trim();

 const userObj={name,designation,company,email,phone,website,address,imageData};
 console.log(userObj);

// Name Validation
const namePattern = /^[A-Za-z ]+$/;

if (name.trim() === "") {

    showError("name", "nameError", "Please enter your name.");
    isValid = false;

    

}
else if (name.trim().length < 2) {

    showError("name", "nameError", "Name must contain at least 2 characters.");
    isValid = false;

}
else if (!namePattern.test(name.trim())) {

    showError("name", "nameError", "Name can contain only letters and spaces.");
    isValid = false;

}

    //Designation Validation
    
    if (designation === "") {
        showError("designation", "designationError", "Please enter your designation.");
        isValid = false;
    }

   // Company Validation
  
        
    if (company === "") {
        showError("company", "companyError", "Please enter your company name.");
        isValid = false;
    }


    // Email Validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

   
    
    if (!emailPattern.test(email)) {
        showError("email", "emailError", "Please enter a valid email address.");
        isValid = false;
    }

   // Phone no. Validation
    const phonePattern = /^[0-9]{10}$/;

 
    //phone no. validation
    if (!phonePattern.test(phone)){
        showError("phone","phoneError","phone number must be exactly 10 digits.");
        isValid = false;
    }

//website validation
const websitePattern = /^(https?:\/\/)?(www\.)?[a-zA-Z0-9-]+\.[a-zA-Z]{2,}(\/.*)?$/;
if(website === ""){
    showError("website","websiteError","Please enter your website.");
    isValid = false;
}



else if(!websitePattern.test(website)){
    showError("website","websiteError","Please enter a valid website(e.g.,www.example.com).");
    isValid = false;
}

   
//address validation
 if (address === "") {
        showError("address", "addressError", "Please enter your address.");
        isValid = false;
    }

    //Profile Image Validation
const profileImageInput = document.getElementById("profileImage");
const file = profileImageInput.files[0];
// Allow only image files
const allowedTypes = [
    "image/jpeg",
    "image/jpg",
    "image/png",
    "image/gif",
    "image/webp"
];
// Maximum file size = 2 MB
const maxSize = 2 * 1024 * 1024; // 2 MB

if (!file) {
    
     showError("profileImageInput", "imageError", "Please upload a profile image.");
        isValid = false;
}



else if (!allowedTypes.includes(file.type)) {
   
     showError("profileImageInput", "imageError", "Only JPG,JPEG,PNG,GIF and WEBP images are allowed.");
        isValid = false;
}



else if (file.size > maxSize) {
    
     showError("profileImageInput", "imageError", "Image size must not exceed 2 MB.");
        isValid = false;
}

  if (!isValid) {
        return;   // Stop only after checking every field
    }
    display(userObj);
    arr.push(userObj);
    localStorage.setItem("userObj",JSON.stringify(arr));
    alert("Signature stored Successfully!");
    reset();
}
function display(userObj){
    const userArray = JSON.parse(localStorage.getItem("userObj"));
    console.log(userArray);
    // Fill Preview
    document.getElementById("pname").textContent = userObj.name;
    document.getElementById("pdesignation").textContent = userObj.designation;
    document.getElementById("pcompany").textContent = userObj.company;
    document.getElementById("pemail").textContent = userObj.email;
    document.getElementById("pphone").textContent = userObj.phone;
    document.getElementById("pwebsite").textContent = userObj.website;
    document.getElementById("paddress").textContent = userObj.address;
// Create Preview box
const previewBox=document.createElement("div");
previewBox.className="preview-box";
// Create signature
const signature = document.createElement("div");
signature.id="signature";
// Create Image
const image = document.createElement("img");
image.id="previewImage";
image.src="https://via.placeholder.com/120";
// Create details
const details= document.createElement("details");
details.className="details";
// Create Name
const pname=document.createElement("h3");
pname.textContent=name;
// Create Designation
const pdesignation=document.createElement("h4");
pdesignation.textContent=designation;
// Create company
const pcompany =document.createElement("p");
pcompany.textContent = company;
// Horizontal line
const hr=document.createElement("hr");
// create contact-info
const contact=document.createElement("div");
contact.className="contact-info";
// create email
const pemail=document.createElement("p");
pemail.innerHTML=`<i class="fa-solid fa-envelope"></i> ${email}`;
// create phone
const pphone = document.createElement("p");
pphone.innerHTML = `<i class="fa-solid fa-phone"></i>${phone}`;
// create website
const pwebsite =document.createElement("p");
pwebsite.innerHTML=`<i class="fa-solid fa-globe"></i>${website}`;
// create address
const paddress=document.createElement("p");
paddress.innerHTML = `<i class="fa-solid fa-location-dot"></i>${address}`;
// Append contact details
contact.appendChild(pemail);
contact.appendChild(pphone);
contact.appendChild(pwebsite);
contact.appendChild(paddress);
// Append Details
details.appendChild(pname);
details.appendChild(pdesignation);
details.appendChild(pcompany);
details.appendChild(hr);
details.appendChild(contact);
// Append signature
signature.appendChild(details);
signature.appendChild(image);
// Append preview
previewBox.appendChild(signature);
document.body.appendChild(previewBox);
 alert("Signature Generated Successfully!");
    // Show Preview
document.querySelector(".preview-box").style.display = "block";
document.getElementById("signature").style.display = "flex";
document.getElementById("copyBtn").style.display = "inline-block";

   
}

//=========================
// Copy Signature
//=========================
function copySignature() {

    const signature = document.getElementById("signature");

    const range = document.createRange();
    range.selectNode(signature);

    window.getSelection().removeAllRanges();
    window.getSelection().addRange(range);

    document.execCommand("copy");

    window.getSelection().removeAllRanges();

    alert("Signature copied successfully!");
}