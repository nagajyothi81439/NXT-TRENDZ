// Write your code here
import {Link} from 'react-router-dom'
import './index.css'

const SimilarProductItem = props => {
  const {productData} = props
  const {id, title, imageUrl, price, rating} = productData

  return (
    <li className="similar-product-item">
      <Link to={`/products/${id}`} className="link-item">
        <img
          src={imageUrl}
          alt={`similar product ${title}`}
          className="similar-product-image"
        />
        <p className="similar-product-title">{title}</p>
        <p className="similar-product-price">Rs {price}/-</p>
        <div className="rating-container">
          <p>{rating}</p>
          <img
            src="https://assets.ccbp.in/frontend/react-js/star-img.png"
            alt="star"
          />
        </div>
      </Link>
    </li>
  )
}

export default SimilarProductItem
