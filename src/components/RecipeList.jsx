import React, { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Link } from 'react-router-dom'
import { Plus, ChefHat, SortAsc } from 'lucide-react'
import { useRecipes } from './RecipeContext'
import RecipeCard from './RecipeCard'
import FilterTabs from './FilterTabs'

function RecipeList() {
  const { recipes } = useRecipes()
  const [searchParams] = useSearchParams()
  const [selectedCategory, setSelectedCategory] = useState('전체')
  const [sortOrder, setSortOrder] = useState('latest')
  const [filteredRecipes, setFilteredRecipes] = useState([])

  const searchQuery = searchParams.get('search') || ''

  useEffect(() => {
    let filtered = [...recipes]

    // 검색어 필터링
    if (searchQuery) {
      filtered = filtered.filter(recipe => 
        recipe.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        recipe.ingredients.some(ing => ing.name.toLowerCase().includes(searchQuery.toLowerCase()))
      )
    }

    // 카테고리 필터링
    if (selectedCategory !== '전체') {
      filtered = filtered.filter(recipe => recipe.category === selectedCategory)
    }

    // 정렬
    switch (sortOrder) {
      case 'latest':
        filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        break
      case 'oldest':
        filtered.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt))
        break
      case 'name':
        filtered.sort((a, b) => a.title.localeCompare(b.title))
        break
      case 'views':
        filtered.sort((a, b) => b.viewCount - a.viewCount)
        break
    }

    setFilteredRecipes(filtered)
  }, [recipes, selectedCategory, sortOrder, searchQuery])

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          {searchQuery ? `"${searchQuery}" 검색 결과` : '레시피 목록'}
        </h1>
        <FilterTabs selectedCategory={selectedCategory} onCategoryChange={setSelectedCategory} />
      </div>

      <div className="flex items-center justify-between mb-6">
        <p className="text-gray-600">
          총 {filteredRecipes.length}개의 레시피
        </p>
        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
          className="px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
        >
          <option value="latest">최신순</option>
          <option value="oldest">오래된순</option>
          <option value="name">이름순</option>
          <option value="views">조회수순</option>
        </select>
      </div>

      {filteredRecipes.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredRecipes.map(recipe => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-gray-100 rounded-xl">
          <ChefHat className="mx-auto h-20 w-20 text-gray-400 mb-4" />
          <p className="text-gray-600 text-lg mb-6">
            {searchQuery ? '검색 결과가 없습니다' : '아직 등록된 레시피가 없습니다'}
          </p>
          <Link
            to="/recipes/new"
            className="inline-flex items-center space-x-2 px-6 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transform hover:scale-105 transition-all"
          >
            <Plus size={20} />
            <span>새 레시피 추가하기</span>
          </Link>
        </div>
      )}
    </div>
  )
}

export default RecipeList