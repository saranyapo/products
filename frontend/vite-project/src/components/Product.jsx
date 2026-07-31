import React from 'react'

const Product = ({title,image,description,price}) => {
  return (
    <div className='flex flex-col h-full border rounded-lg p-4 bg-white '>
        <img src={image} alt={title} className='w-full h-40 object-cover' />
        <div className='flex flex-col p-4 gap-1.5'>
            <h2>{title}</h2>
            <p>{description}</p>
            <p>{price}</p>
        </div>
    </div>
  )
}

export default Product