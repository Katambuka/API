"use client"

import Link from "next/link"

export default function Header() {

  return (

    <header className="
      bg-white
      shadow-sm
      border-b
      sticky
      top-0
      z-50
    ">

      <div className="
        max-w-7xl
        mx-auto
        px-6
        py-4
        flex
        items-center
        justify-between
      ">

        {/* Logo */}

        <div>

          <h1 className="text-2xl font-bold text-green-600">
            NutriDiet
          </h1>

          <p className="text-sm text-gray-500">
            Healthy Lifestyle API
          </p>

        </div>

        {/* Navigation */}

        <nav className="
          hidden
          md:flex
          items-center
          gap-8
        ">

          <Link
            href="/"
            className="
              font-medium
              text-gray-700
              hover:text-green-600
              transition
            "
          >
            Home
          </Link>

          <Link
            href="/"
            className="
              font-medium
              text-gray-700
              hover:text-green-600
              transition
            "
          >
            Diet Plans
          </Link>

          <Link
            href="/"
            className="
              font-medium
              text-gray-700
              hover:text-green-600
              transition
            "
          >
            Nutrition
          </Link>

          <Link
            href="/api/diets"
            className="
              font-medium
              text-gray-700
              hover:text-green-600
              transition
            "
          >
            API
          </Link>

        </nav>

        {/* Buttons */}

        <div className="flex items-center gap-4">

          <button className="
            hidden
            md:block
            px-5
            py-2
            rounded-xl
            border
            border-gray-300
            hover:bg-gray-100
            transition
          ">
            Login
          </button>

          <button className="
            bg-green-500
            text-white
            px-5
            py-2
            rounded-xl
            font-semibold
            hover:bg-green-600
            transition
          ">
            Get Started
          </button>

        </div>

      </div>

    </header>
  )
}