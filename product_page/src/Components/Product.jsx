import React from 'react'

const Product = ({ name, price, image }) => {
    return (

        <>

            <div className='product'>
                <img src={image} alt='product_image' className='productImage'/>
                <div className='prodDesc'>
                    <div className='nameProduct'>
                    <h4>{name}</h4>
                    </div>
                    <div>
                    <h4>RS-{price}</h4>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Product