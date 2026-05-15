export async function GET() {

  const diets = [
    {
      id: 1,
      name: "Grilled Chicken Salad",
      category: "Weight Loss",
      calories: 350,
      protein: "40g",
      carbs: "15g",
      fats: "10g",
      image:
        "https://images.unsplash.com/photo-1546793665-c74683f339c1"
    },

    {
      id: 2,
      name: "Oatmeal With Fruits",
      category: "Healthy Breakfast",
      calories: 280,
      protein: "12g",
      carbs: "45g",
      fats: "6g",
      image:
        "https://images.unsplash.com/photo-1517673400267-0251440c45dc"
    },

    {
      id: 3,
      name: "Salmon and Vegetables",
      category: "High Protein",
      calories: 500,
      protein: "45g",
      carbs: "20g",
      fats: "18g",
      image:
        "https://images.unsplash.com/photo-1467003909585-2f8a72700288"
    },

    {
      id: 4,
      name: "Avocado Toast",
      category: "Healthy Snack",
      calories: 320,
      protein: "8g",
      carbs: "30g",
      fats: "16g",
      image:
        "https://images.unsplash.com/photo-1525351484163-7529414344d8"
    }
  ]

  return Response.json({
    success: true,
    total: diets.length,
    data: diets
  })
}