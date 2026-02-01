import React, { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { Clock, Users, ChefHat, Share2, Edit, Trash2, Check, ChevronLeft } from 'lucide-react'
import { useRecipes } from './RecipeContext'
import RelatedRecipes from './RelatedRecipes'

function RecipeDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { getRecipeById, deleteRecipe, updateRecipe } = useRecipes()
  const [recipe, setRecipe] = useState(null)
  const [checkedIngredients, setCheckedIngredients] = useState({})
  const [notes, setNotes] = useState('')
  const [isEditingNotes, setIsEditingNotes] = useState(false)

  useEffect(() => {
    const foundRecipe = getRecipeById(id)
    if (foundRecipe) {
      setRecipe(foundRecipe)
      setNotes(foundRecipe.notes || '')
      // 조회수 증가
      updateRecipe(id, { ...foundRecipe, viewCount: foundRecipe.viewCount + 1 })
    } else {
      navigate('/recipes')
    }
  }, [id, getRecipeById, navigate])

  const handleDelete = () => {
    if (window.confirm('정말 이 레시피를 삭제하시겠습니까?')) {
      deleteRecipe(id)
      navigate('/recipes')
    }
  }

  const handleShare = () => {
    const url = window.location.href
    navigator.clipboard.writeText(url)
    alert('레시피 링크가 복사되었습니다!')
  }

  const handleIngredientCheck = (index) => {
    setCheckedIngredients(prev => ({ ...prev, [index]: !prev[index] }))
  }

  const handleSaveNotes = () => {
    updateRecipe(id, { ...recipe, notes })
    setIsEditingNotes(false)
  }

  if (!recipe) return null

  const difficultyColor = {
    '쉬움': 'text-green-600 bg-green-100',
    '보통': 'text-orange-600 bg-orange-100',
    '어려움': 'text-red-600 bg-red-100'
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link to="/recipes" className="inline-flex items-center text-gray-600 hover:text-gray-900 mb-6">
        <ChevronLeft size={20} />
        <span>목록으로 돌아가기</span>
      </Link>

      <article className="bg-white rounded-xl shadow-lg overflow-hidden">
        {recipe.image && (
          <div className="h-64 md:h-96 overflow-hidden">
            <img src={recipe.image} alt={recipe.title} className="w-full h-full object-cover" />
          </div>
        )}

        <div className="p-6 md:p-8">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-3xl font-bold text-gray-900">{recipe.title}</h1>
            <div className="flex items-center space-x-2">
              <button
                onClick={handleShare}
                className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <Share2 size={20} />
              </button>
              <Link
                to={`/recipes/${id}/edit`}
                className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <Edit size={20} />
              </Link>
              <button
                onClick={handleDelete}
                className="p-2 text-red-600 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors"
              >
                <Trash2 size={20} />
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 mb-8">
            <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">{recipe.category}</span>
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${difficultyColor[recipe.difficulty]}`}>
              {recipe.difficulty}
            </span>
            <div className="flex items-center text-gray-600">
              <Clock size={16} className="mr-1" />
              <span className="text-sm">{recipe.cookingTime}분</span>
            </div>
            <div className="flex items-center text-gray-600">
              <Users size={16} className="mr-1" />
              <span className="text-sm">{recipe.servings}인분</span>
            </div>
          </div>

          <section className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">재료</h2>
            <div className="bg-gray-50 rounded-lg p-4">
              {recipe.ingredients.map((ingredient, index) => (
                <label key={index} className="flex items-center py-2 cursor-pointer hover:bg-gray-100 px-2 rounded">
                  <input
                    type="checkbox"
                    checked={checkedIngredients[index] || false}
                    onChange={() => handleIngredientCheck(index)}
                    className="w-4 h-4 text-orange-500 rounded focus:ring-orange-500"
                  />
                  <span className={`ml-3 ${checkedIngredients[index] ? 'line-through text-gray-400' : 'text-gray-700'}`}>
                    {ingredient.name} - {ingredient.amount}
                  </span>
                </label>
              ))}
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">조리 과정</h2>
            <ol className="space-y-4">
              {recipe.steps.map((step, index) => (
                <li key={index} className="flex">
                  <span className="flex-shrink-0 w-8 h-8 bg-orange-500 text-white rounded-full flex items-center justify-center text-sm font-semibold">
                    {index + 1}
                  </span>
                  <p className="ml-4 text-gray-700 leading-relaxed">{step}</p>
                </li>
              ))}
            </ol>
          </section>

          <section className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-900">나만의 메모</h2>
              {!isEditingNotes && (
                <button
                  onClick={() => setIsEditingNotes(true)}
                  className="text-sm text-orange-500 hover:text-orange-600"
                >
                  수정
                </button>
              )}
            </div>
            {isEditingNotes ? (
              <div>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 resize-none"
                  rows="4"
                  placeholder="레시피에 대한 메모를 작성하세요..."
                />
                <div className="flex justify-end space-x-2 mt-2">
                  <button
                    onClick={() => setIsEditingNotes(false)}
                    className="px-4 py-2 text-gray-600 hover:text-gray-900"
                  >
                    취소
                  </button>
                  <button
                    onClick={handleSaveNotes}
                    className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600"
                  >
                    저장
                  </button>
                </div>
              </div>
            ) : (
              <p className="text-gray-700 bg-gray-50 rounded-lg p-4">
                {notes || '메모가 없습니다. 수정 버튼을 눌러 메모를 추가하세요.'}
              </p>
            )}
          </section>
        </div>
      </article>

      <RelatedRecipes currentRecipeId={id} category={recipe.category} />
    </div>
  )
}

export default RecipeDetail