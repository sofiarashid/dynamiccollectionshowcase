const desserts = [
  {
    name: "Banana Bread",
    type: "Hot",
    texture: "Soft, moist, slightly dense",
    image: "foodimages/bananabread.jpg",
    temperature: "Hot",
    detail: "Origin: United States"
  },
  {
    name: "Waffles",
    type: "Hot",
    texture: "Crispy outside, fluffy inside",
    image: "foodimages/waffles.jpg",
    temperature: "Hot",
    detail: "Origin: Belgium"
  },
  {
    name: "Crepes",
    type: "Hot",
    texture: "Thin, soft, slightly elastic",
    image: "foodimages/crepes.jpg",
    temperature: "Hot",
    detail: "Origin: France"
  },
  {
    name: "Cookies",
    type: "Warm",
    texture: "Crispy edges, chewy center",
    image: "foodimages/chocchipcookies.jpg",
    temperature: "Warm",
    detail: "Origin: United States"
  },
  {
    name: "Brownies",
    type: "Warm",
    texture: "Fudgy or cakey, dense",
    image: "foodimages/brownies.jpg",
    temperature: "Warm",
    detail: "Origin: United States"
  },
  {
    name: "Croissant",
    type: "Warm",
    texture: "Flaky, buttery, light",
    image: "foodimages/croissant.jpg",
    temperature: "Warm",
    detail: "Origin: France"
  },
  {
    name: "Cupcake",
    type: "Room Temperature",
    texture: "Soft, fluffy",
    image: "foodimages/cupcake.jpg",
    temperature: "Room Temperature",
    detail: "Origin: United States"
  },
  {
    name: "Donut",
    type: "Room Temperature",
    texture: "Soft, airy, or slightly crispy",
    image: "foodimages/donut.jpg",
    temperature: "Room Temperature",
    detail: "Origin: Netherlands"
  },
  {
    name: "Macarons",
    type: "Room Temperature",
    texture: "Chewy, slightly crisp outside",
    image: "foodimages/macaroons.jpg",
    temperature: "Room Temperature",
    detail: "Origin: Italy/France"
  },
  {
    name: "Cannoli",
    type: "Room Temperature",
    texture: "Crispy shell, creamy filling",
    image: "foodimages/cannoli.jpg",
    temperature: "Room Temperature",
    detail: "Origin: Italy"
  },
  {
    name: "Cake",
    type: "Room Temperature",
    texture: "Soft, fluffy, moist",
    image: "foodimages/cake.jpg",
    temperature: "Room Temperature",
    detail: "Origin: Ancient Egypt"
  },
  {
    name: "Ice Cream",
    type: "Cold",
    texture: "Smooth, creamy, frozen",
    image: "foodimages/icecream.jpg",
    temperature: "Cold",
    detail: "Origin: China"
  },
  {
    name: "Tiramisu",
    type: "Cold",
    texture: "Creamy, layered, soft",
    image: "foodimages/tiramisu.jpg",
    temperature: "Cold",
    detail: "Origin: Italy"
  },
  {
    name: "Cheesecake",
    type: "Cold",
    texture: "Dense, creamy, smooth",
    image: "foodimages/cheesecake.jpg",
    temperature: "Cold",
    detail: "Origin: Greece"
  },
  {
    name: "Frozen Yogurt",
    type: "Cold",
    texture: "Creamy, slightly icy",
    image: "foodimages/froyo.jpg",
    temperature: "Cold",
    detail: "Origin: United States"
  },
  {
    name: "Creme Brulee",
    type: "Cold",
    texture: "Creamy custard, crisp sugar top",
    image: "foodimages/cremebrulee.jpg",
    temperature: "Cold",
    detail: "Origin: France"
  }
];

// DOM
const cardContainer = document.querySelector("#cardContainer");
const modal = new bootstrap.Modal(document.getElementById("itemModal"));
const modalTitle = document.getElementById("modalTitle");
const modalImage = document.getElementById("modalImage");
const modalText = document.getElementById("modalText");
const filterButtons = document.querySelectorAll(".filter-btn");

function render(list) {
    cardContainer.innerHTML = "";

    list.forEach(function (item) {

        const col = document.createElement("div");
        col.classList.add("col-md-3");

        col.innerHTML = `
            <div class="card p-2 dessert-card">
                <h5 class="card-title">${item.name}</h5>
                <img src="${item.image}" class="img-fluid mb-2">
                <p>${item.type}</p>
                <p>${item.texture}</p>
                <button class="btn btn-dark more-btn">More Info</button>
            </div>
        `;

        const card = col.querySelector(".dessert-card");

        // CONDITIONAL STYLING
        if (item.temperature === "Hot") {
            card.style.backgroundColor = "#A63D2F";
            card.style.color = "#FFF8F0";
        } else if (item.temperature === "Warm") {
            card.style.backgroundColor = "#C97B63";
            card.style.color = "#5B0D00";
        } else if (item.temperature === "Room Temperature") {
            card.style.backgroundColor = "#E6CCB2";
            card.style.color = "#5E2601";
        } else if (item.temperature === "Cold") {
            card.style.backgroundColor = "#BDE0FE";
            card.style.color = "#1D3557";
        }

        // MODAL
        col.querySelector(".more-btn").addEventListener("click", function () {
            modalTitle.textContent = item.name;
            modalImage.src = item.image;
            modalText.textContent = item.detail;

            modal.show();
        });

        cardContainer.appendChild(col);
    });
}

// FILTER LOGIC
filterButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {

        const selected = btn.dataset.type;
        console.log("Filter selected:", selected);

        if (selected === "all") {
            render(desserts);
        } else {
            const filtered = desserts.filter(item =>
                item.temperature === selected
            );

            console.log(filtered);
            render(filtered);
        }
    });
});

// FIRST LOAD
render(desserts);

console.log("Desserts loaded:", desserts);