const form = document.getElementById("itemForm");
const itemList = document.getElementById("itemList");
const searchBox = document.getElementById("searchBox");

let items = JSON.parse(localStorage.getItem("items")) || [];
let currentFilter = "All";

function renderItems() {
  itemList.innerHTML = "";
  const searchText = searchBox.value.toLowerCase();

  items
    .filter(item => 
      (currentFilter === "All" || item.type === currentFilter) &&
      (item.name.toLowerCase().includes(searchText) || 
       item.desc.toLowerCase().includes(searchText))
    )
    .forEach((item, index) => {
      const li = document.createElement("li");
      li.classList.add(item.type.toLowerCase());
      
      li.innerHTML = `
        <strong>${item.type}:</strong> ${item.name} <br>
        <em>${item.desc}</em> <br>
        📍 ${item.location}
        <button class="delete-btn" onclick="deleteItem(${index})">X</button>
      `;

      if (item.type === "Lost") {
        const markBtn = document.createElement("button");
        markBtn.textContent = "Mark as Found";
        markBtn.style.background = "#2ecc71";
        markBtn.style.color = "white";
        markBtn.style.border = "none";
        markBtn.style.padding = "5px 10px";
        markBtn.style.borderRadius = "4px";
        markBtn.style.cursor = "pointer";
        markBtn.style.marginLeft = "10px";
        markBtn.onclick = () => markAsFound(index);
        li.appendChild(markBtn);
      }

      itemList.appendChild(li);
    });
}

form.addEventListener("submit", function(e) {
  e.preventDefault();

  const item = {
    name: document.getElementById("itemName").value,
    desc: document.getElementById("itemDesc").value,
    location: document.getElementById("itemLocation").value,
    type: document.getElementById("itemType").value
  };

  items.push(item);
  localStorage.setItem("items", JSON.stringify(items));
  renderItems();
  form.reset();
});

function deleteItem(index) {
  items.splice(index, 1);
  localStorage.setItem("items", JSON.stringify(items));
  renderItems();
}

function markAsFound(index) {
  items[index].type = "Found";
  localStorage.setItem("items", JSON.stringify(items));
  renderItems();
}

function filterItems(type) {
  currentFilter = type;
  renderItems();
}

searchBox.addEventListener("input", renderItems);

renderItems();
