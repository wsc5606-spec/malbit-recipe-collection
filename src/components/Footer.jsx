import React from 'react'
import { Heart } from 'lucide-react'

function Footer() {
  return (
    <footer className="bg-white border-t mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="text-center text-sm text-gray-600">
          <p className="flex items-center justify-center space-x-1">
            <span>Made with</span>
            <Heart size={16} className="text-red-500 fill-current" />
            <span>나의 레시피 © 2024</span>
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer