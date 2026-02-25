'use client'

import { faHeart, faShoppingCart, faSignInAlt, faTrash, faStar } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useWishlist } from '@/hooks/useWishlist'
import { useCart } from '@/hooks/useCart'
import { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import { removeFromWishlist } from '@/store/slices/wishlist.slice'

function SkeletonCard() {
  return (
    <div className='bg-white rounded-lg shadow animate-pulse h-80 flex flex-col justify-between p-4'></div>
  )
}

export default function WishlistScreenV2() {
  const router = useRouter()
  const { wishlist, isAuthenticated } = useWishlist()
  const { addProductToCart } = useCart()
  const [mounted, setMounted] = useState(false)
  const dispatch = useDispatch()

  useEffect(() => setMounted(true), [])

  // --- Loading Skeleton ---
  if (!mounted) {
    return (
      <div className='min-h-screen bg-gray-50 py-12'>
        <div className='max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 px-4'>
          {Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} />)}
        </div>
      </div>
    )
  }

  // --- Not Authenticated ---
  if (!isAuthenticated) {
    return (
      <div className='min-h-screen flex items-center justify-center bg-gradient-to-b from-green-50 to-green-100'>
        <div className='bg-white rounded-xl shadow-xl p-12 text-center max-w-lg'>
          <FontAwesomeIcon icon={faHeart} className='text-6xl text-red-500 mb-6 mx-auto' />
          <h2 className='text-3xl font-bold mb-2'>Sign in to see your wishlist</h2>
          <p className='text-gray-600 mb-6'>Save your favorite products and access them anytime.</p>
          <div className='flex flex-col sm:flex-row justify-center gap-4'>
            <Link
              href='/login'
              className='bg-green-500 text-white py-3 px-6 rounded-lg hover:bg-green-600 font-semibold flex items-center justify-center gap-2'
            >
              <FontAwesomeIcon icon={faSignInAlt} />
              Sign In
            </Link>
            <button
              onClick={() => router.push('/categories')}
              className='bg-gray-200 text-gray-800 py-3 px-6 rounded-lg hover:bg-gray-300 font-semibold flex items-center justify-center gap-2'
            >
              <FontAwesomeIcon icon={faShoppingCart} />
              Browse Products
            </button>
          </div>
        </div>
      </div>
    )
  }

  // --- Empty Wishlist ---
  if (wishlist.length === 0) {
    return (
      <div className='min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4'>
        <FontAwesomeIcon icon={faHeart} className='text-7xl text-red-400 mb-6' />
        <h2 className='text-3xl font-bold mb-2'>Your wishlist is empty</h2>
        <p className='text-gray-600 mb-6 text-center max-w-md'>
          Add products you love to your wishlist and come back anytime to view them.
        </p>
        <button
          onClick={() => router.push('/categories')}
          className='bg-green-500 text-white py-3 px-8 rounded-lg hover:bg-green-600 font-semibold flex items-center justify-center gap-2'
        >
          <FontAwesomeIcon icon={faShoppingCart} />
          Browse Products
        </button>
      </div>
    )
  }

  // --- Wishlist Items ---
  return (
    <div className='min-h-screen bg-gray-50 py-12'>
      <div className='max-w-6xl mx-auto px-4'>
        <h1 className='text-3xl font-bold text-gray-900 mb-8'>My Wishlist ({wishlist.length})</h1>

        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6'>
          {wishlist.map(product => (
            <div
              key={product._id}
              className='bg-white rounded-xl shadow hover:shadow-lg transition-all duration-300 overflow-hidden flex flex-col justify-between'
            >
              {/* Image */}
              <div
                className='cursor-pointer relative h-52 bg-gray-50 flex items-center justify-center overflow-hidden'
                onClick={() => router.push(`/product-details/${product._id}`)}
              >
                <img
                  src={product.imageCover}
                  alt={product.title}
                  className='max-w-[80%] max-h-full object-contain transition-transform duration-500 group-hover:scale-105'
                />
              </div>

              {/* Product Info */}
              <div className='p-4 flex-1 flex flex-col justify-between'>
                <div>
                  <span
                    onClick={() => router.push(`/categories/${product.category._id}`)}
                    className='text-green-600 text-xs font-bold uppercase mb-1 inline-block cursor-pointer hover:underline'
                  >
                    {product.category.name}
                  </span>
                  <h3 className='text-gray-800 font-semibold text-sm mb-2 line-clamp-2'>
                    {product.title}
                  </h3>
                  <div className='flex items-center gap-1 mb-2'>
                    {[...Array(5)].map((_, i) => (
                      <FontAwesomeIcon
                        key={i}
                        icon={faStar}
                        className={`text-[10px] ${i < Math.floor(product.ratingsAverage) ? 'text-yellow-400' : 'text-gray-300'}`}
                      />
                    ))}
                    <span className='text-[10px] text-gray-400 ml-1'>({product.ratingsQuantity})</span>
                  </div>
                </div>

                <div className='flex items-center justify-between mt-4'>
                  <div className='flex flex-col'>
                    {product.priceAfterDiscount ? (
                      <>
                        <span className='text-gray-400 text-xs line-through'>{product.price} EGP</span>
                        <span className='text-green-600 font-bold text-sm'>{product.priceAfterDiscount} EGP</span>
                      </>
                    ) : (
                      <span className='text-green-600 font-bold text-sm'>{product.price} EGP</span>
                    )}
                  </div>

                  <div className='flex flex-col gap-2'>
                    <button
                      onClick={(e) => {
                        e.preventDefault()
                        e.stopPropagation()
                        addProductToCart(product, 1)
                      }}
                      className='bg-green-500 text-white py-1 px-3 rounded-md text-xs font-semibold hover:bg-green-600 flex items-center gap-1'
                    >
                      <FontAwesomeIcon icon={faShoppingCart} />
                      Add
                    </button>

                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        dispatch(removeFromWishlist(product._id))
                      }}
                      className='bg-red-100 text-red-500 py-1 px-3 rounded-md text-xs font-semibold hover:bg-red-200 flex items-center gap-1'
                    >
                      <FontAwesomeIcon icon={faTrash} />
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}