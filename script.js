const categoriesContainer = document.getElementById("CategoriesContainer")
const LoadingSpinner = document.getElementById("loading-spinner")




async function loadCategories() {
    const res = await fetch("https://openapi.programming-hero.com/api/categories");
    const data = await res.json();

    data.categories.forEach(category => {
        const btn = document.createElement("button");
        btn.className = "btn btn-outline w-full font-bold"
        btn.textContent = category.category_name
        categoriesContainer.appendChild(btn);

    });

    // categoriesContainer.innerHTML =
}




loadCategories();