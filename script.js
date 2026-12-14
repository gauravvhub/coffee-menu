
const coffeeItems = [
    {
        name: "Classic Espresso",
        category: "hot",
        price: 120,
        image: "https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=600",
        description: "Rich, bold and perfectly extracted espresso."
    },
    {
        name: "Cappuccino",
        category: "hot",
        price: 160,
        image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=600",
        description: "Espresso topped with silky steamed milk foam."
    },
    {
        name: "Caramel Latte",
        category: "hot",
        price: 190,
        image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600",
        description: "Smooth latte with delicious caramel sweetness."
    },
    {
        name: "Iced Coffee",
        category: "cold",
        price: 150,
        image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=600",
        description: "Refreshing chilled coffee for every mood."
    },
    {
        name: "Cold Brew",
        category: "cold",
        price: 180,
        image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600",
        description: "Slow-steeped coffee with a smooth finish."
    },
    {
        name: "Mocha Special",
        category: "special",
        price: 220,
        image: "https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?w=600",
        description: "A beautiful blend of espresso and chocolate."
    },
    {
        name: "Vanilla Frappe",
        category: "special",
        price: 210,
        image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=600",
        description: "Creamy vanilla blended with chilled coffee."
    },
    {
        name: "Americano",
        category: "hot",
        price: 130,
        image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600",
        description: "Espresso balanced with hot water."
    },
    {
        name: "Iced Mocha",
        category: "cold",
        price: 200,
        image: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=600",
        description: "Cold coffee with rich chocolate flavor."
    }
];

const menuGrid = document.getElementById("menu-grid");
const cartCount = document.getElementById("cart-count");
const filterButtons = document.querySelectorAll(".filter-btn");

let cart = 0;

function displayCoffee(category = "all") {

    menuGrid.innerHTML = "";

    const filteredItems = category === "all"
        ? coffeeItems
        : coffeeItems.filter(item => item.category === category);

    filteredItems.forEach(item => {

        const card = document.createElement("div");
        card.className = "coffee-card";

        const image = document.createElement("img");
        image.src = item.image;
        image.alt = item.name;
        image.loading = "lazy";

        const content = document.createElement("div");
        content.className = "card-content";

        const top = document.createElement("div");
        top.className = "card-top";

        const heading = document.createElement("h3");
        heading.textContent = item.name;

        const price = document.createElement("span");
        price.className = "price";
        price.textContent = `₹${item.price}`;

        const description = document.createElement("p");
        description.textContent = item.description;

        const button = document.createElement("button");
        button.className = "add-btn";
        button.textContent = "Add to Cart +";

        button.addEventListener("click", () => {
            cart++;
            cartCount.textContent = cart;

            button.textContent = "Added ✓";

            setTimeout(() => {
                button.textContent = "Add to Cart +";
            }, 1000);
        });

        top.append(heading, price);
        content.append(top, description, button);
        card.append(image, content);

        menuGrid.appendChild(card);
    });
}

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");

        const category = button.dataset.category;

        displayCoffee(category);
    });
});

// Initial menu
displayCoffee();
