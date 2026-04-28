const categoryContainer = document.getElementById("category-container");
const foodContainer = document.getElementById("food-container");
const detailsContainer = document.getElementById("detailsContainer");

const loadData = () => {
  const url = " https://taxi-kitchen-api.vercel.app/api/v1/categories";
  fetch(url)
    .then((res) => res.json())
    .then((data) => displayCategory(data.categories));
};
const loadFood = (id) => {
  const url = id
    ? `https://taxi-kitchen-api.vercel.app/api/v1/categories/${id}`
    : `https://taxi-kitchen-api.vercel.app/api/v1/foods/random`;

  // 1. Remove active class from all buttons
  const catBTns = document.querySelectorAll(".btn-category");
  catBTns.forEach((btn) => {
    btn.classList.remove("bg-green-500");
  });

  // 2. ONLY try to add the class if id exists
  if (id) {
    const currentBtn = document.getElementById(`cat-btn-${id}`);
    if (currentBtn) {
      currentBtn.classList.add("bg-green-500");
    }
  }

  fetch(url)
    .then((res) => res.json())
    .then((data) => displayFoods(data.foods));
};
const displayCategory = (categories) => {
  categoryContainer.innerHTML = "";
  for (const cat of categories) {
    const categoryCard = document.createElement("div");
    categoryCard.innerHTML = `
    <button id="cat-btn-${cat.id}" onclick="loadFood(${cat.id})" class="btn justify-start btn-block shadow btn-category">
            <img
              src="${cat.categoryImg}"
              alt=""
              class="w-10"
            />${cat.categoryName}
          </button>
    `;
    categoryContainer.append(categoryCard);
  }
};
const loadFoodDetails = (id) => {
  fetch(`https://taxi-kitchen-api.vercel.app/api/v1/foods/${id}`)
    .then((res) => res.json())
    .then((data) => displayModal(data.details));
};
const displayModal = (food) => {
  detailsContainer.innerHTML = `
      <div>
              <h2 class="text-2xl font-bold">${food.title}</h2>
              <img src="${food.foodImg}">
            </div>
            <div class="badge badge-primary">
            ${food.area}
            </div>
             <a href="${food.video}" class="btn btn-warning"> watch video</a>
            `;
  document.getElementById("my_modal_3").showModal();
};
const displayFoods = (foods) => {
  foodContainer.innerHTML = "";
  for (const food of foods) {
    const foodCard = document.createElement("div");
    foodCard.innerHTML = `
    <div onclick="loadFoodDetails(${food.id})" class="p-5 bg-white flex gap-3 shadow rounded-xl">
            <div class="img flex-1">
              <img
                src="${food.foodImg}"
                alt=""
                class="w-[160px] rounded-xl h-[160px] object-cover"
              />
            </div>
            <div class="flex-2">
              <h1 class="text-xl font-bold">
               ${food.title}
              </h1>

              <div class="badge badge-warning">${food.category}</div>

              <div class="divider divider-end">
                <h2 class="text-yellow-600 font-semibold">
                  $ <span class="price">${food.price}</span> BDT
                </h2>
              </div>

              <button class="btn btn-warning">
                <i class="fa-solid fa-square-plus"></i>
                Add This Item
              </button>
            </div>
          </div>
    `;
    foodContainer.append(foodCard);
  }
};
loadData();
loadFood();
