import React from 'react'
import { Link } from 'react-router-dom'
import { Clock, Users, TrendingUp, Plus, ChefHat } from 'lucide-react'
import { useRecipes } from './RecipeContext'
import RecipeCard from './RecipeCard'
import CategoryGrid from './CategoryGrid'
import StatsCards from './StatsCards'

function Home() {
  const { recipes } = useRecipes()
  const recentRecipes = recipes.slice(-4).reverse()

  return (
    <div className="space-y-12 py-8">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center py-12 bg-gradient-to-r from-orange-50 to-orange-100 rounded-2xl">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">나만의 레시피 보관함</h1>
          <p className="text-lg text-gray-600 mb-8">소중한 레시피를 한 곳에 모아 관리하세요</p>
          <Link
            to="/recipes/new"
            className="inline-flex items-center space-x-2 px-6 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transform hover:scale-105 transition-all"
          >
            <Plus size={20} />
            <span>새 레시피 추가하기</span>
          </Link>
        </div>
      </section>

      {/* Stats Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-semibold text-gray-900 mb-6">레시피 통계</h2>
        <StatsCards />
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-semibold text-gray-900 mb-6">카테고리별 레시피</h2>
        <CategoryGrid />
      </section>

      {/* Recent Recipes */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold text-gray-900">최근 추가된 레시피</h2>
          <Link to="/recipes" className="text-orange-500 hover:text-orange-600 font-medium">
            전체보기
          </Link>
        </div>
        {recentRecipes.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {recentRecipes.map(recipe => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-gray-100 rounded-xl">
            <ChefHat className="mx-auto h-16 w-16 text-gray-400 mb-4" />
            <p className="text-gray-600 mb-4">아직 등록된 레시피가 없습니다</p>
            <Link
              to="/recipes/new"
              className="inline-flex items-center space-x-2 px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600"
            >
              <Plus size={20} />
              <span>첫 레시피 추가하기</span>
            </Link>
          </div>
        )}
      </section>
    </div>
  )
}

export default Home