import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './components/Home'
import RecipeList from './components/RecipeList'
import RecipeDetail from './components/RecipeDetail'
import RecipeForm from './components/RecipeForm'
import { RecipeProvider } from './components/RecipeContext'

function App() {
  return (
    <RecipeProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/recipes" element={<RecipeList />} />
            <Route path="/recipes/:id" element={<RecipeDetail />} />
            <Route path="/recipes/new" element={<RecipeForm />} />
            <Route path="/recipes/:id/edit" element={<RecipeForm />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </RecipeProvider>
  )
}

export default App