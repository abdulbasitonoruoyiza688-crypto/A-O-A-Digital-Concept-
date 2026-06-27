document.querySelector("form").addEventListener("submit", function(e){
e.preventDefault();

alert(
"Thank you for contacting A O A Digital Concept. We will get back to you shortly."
);

this.reset();
}); 
