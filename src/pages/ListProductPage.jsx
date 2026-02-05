import { useParams } from "react-router-dom";
import FooterComponent from "../components/NavFooter/FooterComponent";
import NavbarComponent from "../components/NavFooter/NavbarComponent";
import ProductDetailComponent from "../components/Products/ProductDetailComponent";
import { useEffect, useState } from "react";

export default function ListProductPage() {
  const {proId} = useParams();
  // create state to handle data
  const [product, setProductById] = useState({});
  
  // Normalize image URL from API response
  const normalizeImageUrl = (imageUrl) => {
    if (!imageUrl) return 'https://img.freepik.com/free-vector/illustration-gallery-icon_53876-27002.jpg';
    
    // Remove quotes if they exist (API sometimes returns quoted URLs)
    let url = String(imageUrl).replace(/^["']|["']$/g, '');
    
    // Ensure it's a valid HTTP(S) URL
    if (!url.startsWith('http')) {
      return 'https://img.freepik.com/free-vector/illustration-gallery-icon_53876-27002.jpg';
    }
    return url;
  };

  // Get image from product
  const getProductImage = () => {
    if (product?.images && product.images.length > 0) {
      return normalizeImageUrl(product.images[0]);
    }
    return 'https://img.freepik.com/free-vector/illustration-gallery-icon_53876-27002.jpg';
  };
  
  useEffect(()=>{
      // create function to perform fetching single data of product
      async function fetchSingleProduct(){
          console.log("the product id: ", proId);
          const response = await fetch(`https://api.escuelajs.co/api/v1/products/${proId}`);
          const singleProduct = await response.json(); 
          setProductById(singleProduct);
      }
      fetchSingleProduct();
  },[proId])

  return (
    <div>
      
        {/* <h1>Product Id: {proId}</h1> */}
        {/* render detail product by id */}
        <ProductDetailComponent
          slug={product?.slug || ''}
          title={product?.title || ''}
          description={product?.description || ''}
          image={getProductImage()}
          price={product?.price || ''}
        />
     
    </div>
  )
}
