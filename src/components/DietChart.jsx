import React, { useState } from "react";
import './DietChart.css';

const DietChart = () => {
  const [dietType, setDietType] = useState('bulking');

 const bulkingMeals = [
  {
    meal: 'Breakfast',
    food: 'Oats + Banana + 4 Eggs',
    image: 'https://diaryofamidwestmom.com/wp-content/uploads/2024/10/egg-in-oatmeal-7-1024x683.jpg', // oats/banana/egg
  },
  {
    meal: 'Lunch',
    food: 'Rice + Chicken Curry + Veggies',
    image: 'https://cdn.apartmenttherapy.info/image/upload/v1631883973/k/Photo/Recipes/2021-09-sonoko-sakai-curry-with-rice/2021-09-09_ATK10573.jpg', // rice + curry
  },
  {
    meal: 'Snack',
    food: 'Bulk Shake + Nuts',
    image: 'https://cdn.muscleandstrength.com/sites/default/files/field/feature-image/recipe/peanut-butter-banana-shake.jpg', // shake
  },
  {
    meal: 'Dinner',
    food: 'Chapati + Paneer + Curd',
    image: 'https://i.pinimg.com/736x/7a/cb/ab/7acbabf826ac357cada09d5568bb5627.jpg', // Indian thali
  },
];

const cuttingMeals = [
  {
    meal: 'Breakfast',
    food: 'Boiled Eggs + Apple + Green Tea',
    image: 'https://media.istockphoto.com/id/637033832/photo/healthy-organic-breakfast-boiled-eggs-cup-of-tea-orange-juice.jpg?s=612x612&w=is&k=20&c=kOSseBucxz8uUBL60-ZO5yOpnPqktlmSTYerxqsb4ZY=', // eggs + fruit
  },
  {
    meal: 'Lunch',
    food: 'Brown Rice + Grilled Chicken + Salad',
    image: 'https://scontent.fccj2-2.fna.fbcdn.net/v/t39.30808-6/491894479_1171304215009835_6746632264794756610_n.jpg?stp=dst-jpg_p526x296_tt6&_nc_cat=101&ccb=1-7&_nc_sid=aa7b47&_nc_ohc=bYInGpGYXz0Q7kNvwHvw3d_&_nc_oc=AdnxOdwJS6b9KSl4KJeQQKJErf4hvETYW9Gb6c3H8BEA0U2nirFmi4rTqTcbAL47dceUuVDd1m8QElq10gBNAeNo&_nc_zt=23&_nc_ht=scontent.fccj2-2.fna&_nc_gid=NMNt8RagyluHPjseZfe8UQ&oh=00_AfRcCwCpe1UdGQelC2Jx10m1FgslrLJGSGrDFVXnJzgdgw&oe=68733977', // grilled chicken
  },
  {
    meal: 'Snack',
    food: 'Fruits + Green Tea',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRLe1QXGNSWrablS0kWY5IHE3SyGhZimZk7_A&s', // fruits
  },
  {
    meal: 'Dinner',
    food: 'Vegetable Soup + Paneer + Curd',
    image: 'https://static.toiimg.com/photo/57888852.cms', // soup
  },
];

const vegBulkingMeals = [
  {
    meal: 'Breakfast',
    food: 'Oats + Banana + Milk + Peanut Butter',
    image: 'https://fitfoodiefinds.com/wp-content/uploads/2016/04/square-2.jpg',
  },
  {
    meal: 'Lunch',
    food: 'Paneer Curry + Rice + Mixed Veggies',
    image: 'https://www.madhuseverydayindian.com/wp-content/uploads/2022/06/dhaba-style-paneer-curry-683x1024.jpg',
  },
  {
    meal: 'Snack',
    food: 'Protein Shake + Almonds',
    image: 'https://www.promixx.com/cdn/shop/articles/unnamed_e876c322-c6cc-4d46-b05a-39fbff5627ac.jpg?v=1743164566',
  },
  {
    meal: 'Dinner',
    food: 'Chapati + Soya Chunks Curry + Curd',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRsaF4_E55HIzWVDMusCZ1J28H-KpNWj0UncIbFVI5MKBKIVvHbDi2BB5tXHakpkAO7IAM&usqp=CAU',
  },
];

const vegCuttingMeals = [
  {
    meal: 'Breakfast',
    food: 'Sprouts + Apple + Green Tea',
    image: 'https://fedandfit.com/wp-content/uploads/2022/02/Shredded-Brussels-Sprouts-Salad-with-Apple-Cider-Vinaigrette-Ingredients-1200x1800.jpg',
  },
  {
    meal: 'Lunch',
    food: 'Brown Rice + Dal + Salad',
    image: 'https://i.pinimg.com/736x/ea/a5/99/eaa599a3616a09ed378919e2e74cb0a2.jpg',
  },
  {
    meal: 'Snack',
    food: 'Fruit Bowl + Herbal Tea',
    image: 'https://media.istockphoto.com/id/175211009/photo/herbal-tea-and-fresh-fruits.jpg?s=170667a&w=0&k=20&c=YyqWoXW3j4hZZVOc4Q-wITr-mhCHusD8Kx7ZkGTreSM=',
  },
  {
    meal: 'Dinner',
    food: 'Soup + Grilled Paneer + Steamed Veggies',
    image: 'https://easy-peasy.ai/cdn-cgi/image/quality=80,format=auto,width=700/https://media.easy-peasy.ai/74bb9a9a-0a6f-4d44-bda4-35e7cf6b690f/8723b53c-e6ae-4976-9b88-b7645831ca8e.png',
  },
];

let currentMeals;

switch (dietType) {
  case 'bulking':
    currentMeals = bulkingMeals;
    break;
  case 'cutting':
    currentMeals = cuttingMeals;
    break;
  case 'vegBulking':
    currentMeals = vegBulkingMeals;
    break;
  case 'vegCutting':
    currentMeals = vegCuttingMeals;
    break;
  default:
    currentMeals = [];
}

const getDescription = () => {
  switch (dietType) {
    case 'bulking':
      return "Bulking (non-veg) focuses on calorie surplus with high protein and carbs including chicken and eggs.";
    case 'cutting':
      return "Cutting (non-veg) is about fat loss through calorie deficit with lean proteins like eggs and grilled chicken.";
    case 'vegBulking':
      return "Vegetarian bulking focuses on muscle gain using plant protein sources like paneer, soya, nuts, and dairy.";
    case 'vegCutting':
      return "Vegetarian cutting aims for fat loss with light meals rich in sprouts, dal, fruits, and paneer.";
    default:
      return "";
  }
};

    return (
        <div className="diet-container">
          <p className="diet-description">{getDescription()}</p>

            <h2>🍽️ Diet Chart</h2>
           <select
  className="diet-select"
  value={dietType}
  onChange={(e) => setDietType(e.target.value)}
>
  <option value="bulking">Bulking</option>
  <option value="cutting">Cutting</option>
  <option value="vegBulking">Bulking(Veg)</option>
  <option value="vegCutting">Cutting(Veg)</option>
</select>


      <ul className="diet-list">
        {currentMeals.map((item, index) => (
          <li key={index}className="diet-item">
             <img src={item.image} alt={item.meal} className="meal-image" />

            <strong>{item.meal}:</strong> {item.food}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default DietChart;