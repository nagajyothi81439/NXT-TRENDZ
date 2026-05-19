// Write your code here
import {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import {BsPlusSquare, BsDashSquare} from 'react-icons/bs'

import Header from '../Header'
import SimilarProductItem from '../SimilarProductItem'

import './index.css'

const apiStatusConstants = {
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class ProductItemDetails extends Component {
  state = {
    productData: {},
    similarProducts: [],
    apiStatus: apiStatusConstants.inProgress,
    quantity: 1,
  }

  componentDidMount() {
    this.getProductDetails()
  }

  getFormattedData = data => ({
    id: data.id,
    title: data.title,
    price: data.price,
    description: data.description,
    imageUrl: data.image_url,
    brand: data.brand,
    rating: data.rating,
    totalReviews: data.total_reviews,
    availability: data.availability,
  })

  getProductDetails = async () => {
    this.setState({apiStatus: apiStatusConstants.inProgress})

    const jwtToken = Cookies.get('jwt_token')
    const {match} = this.props
    const {id} = match.params

    const apiUrl = `https://apis.ccbp.in/products/${id}`
    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }

    const response = await fetch(apiUrl, options)

    if (response.ok === true) {
      const data = await response.json()
      const updatedData = this.getFormattedData(data)
      const updatedSimilarProducts = data.similar_products.map(each =>
        this.getFormattedData(each),
      )

      this.setState({
        productData: updatedData,
        similarProducts: updatedSimilarProducts,
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  onClickIncrement = () => {
    this.setState(prevState => ({quantity: prevState.quantity + 1}))
  }

  onClickDecrement = () => {
    const {quantity} = this.state
    if (quantity > 1) {
      this.setState(prevState => ({quantity: prevState.quantity - 1}))
    }
  }

  onClickContinueShopping = () => {
    const {history} = this.props
    history.replace('/products')
  }

  renderLoader = () => (
    <div data-testid="loader" className="loader-container">
      <Loader type="ThreeDots" color="#0b69ff" height={50} width={50} />
    </div>
  )

  renderFailureView = () => (
    <div className="failure-view-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-error-view-img.png"
        alt="error view"
        className="failure-img"
      />
      <h1>Product Not Found</h1>
      <button type="button" onClick={this.onClickContinueShopping}>
        Continue Shopping
      </button>
    </div>
  )

  renderProductDetails = () => {
    const {productData, similarProducts, quantity} = this.state
    const {
      title,
      imageUrl,
      price,
      description,
      brand,
      rating,
      totalReviews,
      availability,
    } = productData

    return (
      <>
        <div className="product-details-container">
          <img src={imageUrl} alt="product" className="product-image" />

          <div className="product-details">
            <h1>{title}</h1>
            <p className="price">Rs {price}/-</p>

            <div className="rating-reviews">
              <div className="rating-container">
                <p>{rating}</p>
                <img
                  src="https://assets.ccbp.in/frontend/react-js/star-img.png"
                  alt="star"
                />
              </div>
              <p>{totalReviews} Reviews</p>
            </div>

            <p>{description}</p>
            <p>
              <span>Available:</span> {availability}
            </p>
            <p>
              <span>Brand:</span> {brand}
            </p>

            <hr />

            <div className="quantity-container">
              <button
                type="button"
                data-testid="minus"
                onClick={this.onClickDecrement}
              >
                <BsDashSquare />
              </button>
              <p>{quantity}</p>
              <button
                type="button"
                data-testid="plus"
                onClick={this.onClickIncrement}
              >
                <BsPlusSquare />
              </button>
            </div>

            <button type="button" className="add-to-cart-btn">
              ADD TO CART
            </button>
          </div>
        </div>

        <h1 className="similar-products-heading">Similar Products</h1>
        <ul className="similar-products-list">
          {similarProducts.map(each => (
            <SimilarProductItem key={each.id} productData={each} />
          ))}
        </ul>
      </>
    )
  }

  render() {
    const {apiStatus} = this.state

    return (
      <>
        <Header />
        {apiStatus === apiStatusConstants.inProgress && this.renderLoader()}
        {apiStatus === apiStatusConstants.failure && this.renderFailureView()}
        {apiStatus === apiStatusConstants.success &&
          this.renderProductDetails()}
      </>
    )
  }
}

export default ProductItemDetails
