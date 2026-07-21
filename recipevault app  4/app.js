let recipes = [

{
    title: "Chocolate Cake",
    category: "Dessert",
    time: "45 mins",
    difficulty: "Easy",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80",
    description: "A rich and moist chocolate cake perfect for celebrations.",
    ingredients: [
        "Flour",
        "Cocoa powder",
        "Eggs",
        "Sugar"
    ]
},

{
    title: "Creamy Pasta Alfredo",
    category: "Dinner",
    time: "25 mins",
    difficulty: "Medium",
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=800&q=80",
    description: "Classic creamy Alfredo pasta with a smooth cheesy sauce.",
    ingredients: [
        "Pasta",
        "Cream",
        "Cheese",
        "Garlic"
    ]
},

{
    title: "Avocado Toast",
    category: "Breakfast",
    time: "10 mins",
    difficulty: "Easy",
    image: "https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?auto=format&fit=crop&w=800&q=80",
    description: "A healthy and quick breakfast with fresh avocado.",
    ingredients: [
        "Bread",
        "Avocado",
        "Egg",
        "Seasoning"
    ]
},

{
    title: "Chicken Biryani",
    category: "Lunch",
    time: "1 hour",
    difficulty: "Medium",
    image: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?auto=format&fit=crop&w=800&q=80",
    description: "Aromatic rice dish packed with spices and flavors.",
    ingredients: [
        "Rice",
        "Chicken",
        "Spices",
        "Yogurt"
    ]
},

{
    title: "Blueberry Pancakes",
    category: "Breakfast",
    time: "20 mins",
    difficulty: "Easy",
    image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&w=800&q=80",
    description: "Fluffy pancakes topped with fresh blueberries.",
    ingredients: [
        "Flour",
        "Milk",
        "Blueberries",
        "Eggs"
    ]
},

{
    title: "Fresh Garden Salad",
    category: "Lunch",
    time: "15 mins",
    difficulty: "Easy",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80",
    description: "A refreshing salad with vegetables and herbs.",
    ingredients: [
        "Lettuce",
        "Tomatoes",
        "Cucumber",
        "Olives"
    ]
},

{
    title: "Strawberry Cheesecake",
    category: "Dessert",
    time: "50 mins",
    difficulty: "Medium",
    image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=800&q=80",
    description: "Creamy cheesecake topped with sweet strawberries.",
    ingredients: [
        "Cream cheese",
        "Biscuits",
        "Strawberries",
        "Sugar"
    ]
},

{
    title: "Grilled Chicken",
    category: "Dinner",
    time: "40 mins",
    difficulty: "Medium",
    image: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=800&q=80",
    description: "Juicy grilled chicken with herbs and spices.",
    ingredients: [
        "Chicken",
        "Herbs",
        "Olive oil",
        "Spices"
    ]
}

];
let recipeContainer = document.getElementById("recipeContainer");
function displayRecipes(recipeArray){

    recipeContainer.innerHTML = "";

    recipeArray.forEach(function(recipe){

        let card = document.createElement("div");

        card.classList.add("recipe-card");

    card.innerHTML = `

<img src="${recipe.image}" alt="${recipe.title}">

<div class="card-content">

<h3>${recipe.title}</h3>

<p>${recipe.description}</p>

<div class="details">
<span>⏱ ${recipe.time}</span>
<span>⭐ ${recipe.difficulty}</span>
</div>

<button onclick="showRecipe('${recipe.title}')">
    View Recipe
</button>

</div>

`;

        recipeContainer.appendChild(card); // <-- ADD THIS

    });

}
displayRecipes(recipes);
let searchInput = document.getElementById("searchInput");

searchInput.addEventListener("keyup", function(){

    let searchValue = searchInput.value.toLowerCase();

    let filteredRecipes = recipes.filter(function(recipe){

        return recipe.title.toLowerCase().includes(searchValue);

    });

    displayRecipes(filteredRecipes);

});

function filterRecipes(category){

    if(category === "All"){

        displayRecipes(recipes);

        return;

    }

    let filteredRecipes = recipes.filter(function(recipe){

        return recipe.category === category;

    });

    displayRecipes(filteredRecipes);

}
function scrollRecipes(){

    document
    .getElementById("recipeContainer")
    .scrollIntoView({
        behavior:"smooth"
    });

}
function showRecipe(title){

    let recipe = recipes.find(function(item){

        return item.title === title;

    });


    alert(
        recipe.title + "\n\n" +
        "Ingredients:\n" +
        recipe.ingredients.join(", ") +
        "\n\n" +
        recipe.description
    );

}