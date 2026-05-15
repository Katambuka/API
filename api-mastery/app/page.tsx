"use client"
import Link from "next/link"


import { useEffect, useState } from "react"
import Header from "./components/Header"

interface Diet {
  id: number
  name: string
  category: string
  calories: number
  protein: string
  carbs: string
  fats: string
  image: string
}

export default function Home() {

  const [diets, setDiets] = useState<Diet[]>([])

  useEffect(() => {

    async function fetchDiets() {

      const res = await fetch("/api/diets")
      const data = await res.json()

      setDiets(data.data)
    }

    fetchDiets()

  }, [])

  return (
  <> <Header />
    <main className="min-h-screen bg-gray-100 p-6">

      <div className="max-w-7xl mx-auto">

        {/* Header */}

        <div className="mb-10">

          <h1 className="text-5xl font-bold text-gray-900">
            Diet & Nutrition For Nathan
          </h1>

          <p className="text-gray-600 mt-3 text-lg">
            Healthy meals with calories and nutrients
          </p>

        </div>

        {/* Cards */}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          {diets.map((diet) => (

            <div
              key={diet.id}
              className="
                bg-white
                rounded-3xl
                overflow-hidden
                shadow-lg
                hover:shadow-2xl
                transition
                duration-300
                hover:-translate-y-2
              "
            >

              {/* Image */}

              <div className="relative">

                <img
                  src={diet.image}
                  alt={diet.name}
                  className="w-full h-64 object-cover"
                />

                <div className="
                  absolute
                  top-4
                  left-4
                  bg-green-500
                  text-white
                  px-4
                  py-1
                  rounded-full
                  text-sm
                  font-semibold
                ">
                  {diet.category}
                </div>

              </div>

              {/* Content */}

              <div className="p-6">

                <div className="flex items-center justify-between">

                  <h2 className="text-2xl font-bold text-gray-900">
                    {diet.name}
                  </h2>

                  <div className="
                    bg-orange-100
                    text-orange-600
                    px-3
                    py-1
                    rounded-full
                    text-sm
                    font-bold
                  ">
                    {diet.calories} cal
                  </div>

                </div>

                {/* Nutrients */}

                <div className="grid grid-cols-3 gap-3 mt-6">

                  <div className="
                    bg-red-50
                    p-4
                    rounded-2xl
                    text-center
                  ">

                    <p className="text-sm text-gray-500">
                      Protein
                    </p>

                    <h3 className="text-xl font-bold text-red-500">
                      {diet.protein}
                    </h3>

                  </div>

                  <div className="
                    bg-blue-50
                    p-4
                    rounded-2xl
                    text-center
                  ">

                    <p className="text-sm text-gray-500">
                      Carbs
                    </p>

                    <h3 className="text-xl font-bold text-blue-500">
                      {diet.carbs}
                    </h3>

                  </div>

                  <div className="
                    bg-yellow-50
                    p-4
                    rounded-2xl
                    text-center
                  ">

                    <p className="text-sm text-gray-500">
                      Fats
                    </p>

                    <h3 className="text-xl font-bold text-yellow-500">
                      {diet.fats}
                    </h3>

                  </div>

                </div>

                {/* Button */}
                <Link href={`/api/diets/${diet.id}`}></Link>
                <button className="
                  w-full
                  mt-6
                  bg-black
                  text-white
                  py-3
                  rounded-2xl
                  font-semibold
                  hover:bg-gray-800
                  transition
                ">
                  View Details
                </button>

              </div>

            </div>

          ))}

        </div>

      </div>

    </main>
    </>
  )
}