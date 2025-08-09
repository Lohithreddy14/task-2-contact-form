document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();
  alert("Form submitted successfully!");
  this.reset();
});

function addTask() {
  const taskInput = document.getElementById("taskInput");
  const task = taskInput.value.trim();
  if (task !== "") {
    const li = document.createElement("li");
    li.textContent = task;
    document.getElementById("taskList").appendChild(li);
    taskInput.value = "";
  }
}

function addImage() {
  const imageUrlInput = document.getElementById("imageUrlInput");
  const url = imageUrlInput.value.trim();
  if (url !== "") {
    const img = document.createElement("img");
    img.src = url;
    document.getElementById("imageGallery").appendChild(img);
    imageUrlInput.value = "";
  }
}