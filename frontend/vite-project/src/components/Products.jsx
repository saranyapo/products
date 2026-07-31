import React,{useState,useEffect} from 'react'
import axios from 'axios'
import Product from './Product'

const Products = () => {
    const apiUrl = "https://fakestoreapi.com/products"
    const [data,setData] = useState([])
    const [error,setError] = useState(null)
    useEffect(()=>{
        const fetchData = async()=>{
            try {
                const response = await axios.get(apiUrl)
                setData(response.data)
                console.log(error)
            }catch(error){
                console.log(error)
                setError(error.message)
            }
        }
        fetchData()
    },[])
if(error) return <p>Error:{error}</p>
if(!data ||data.length == 0){
    return <p>No data found </p>

}
  return (
    <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-4'>
        {
            data.map(p=>(
                <Product
                    key={p.id}
                    title={p.title}
                    image={p.image}
                    description = {p.description}
                    price={p.price}
                />
            ))
        }
    </div>
  )
}
export default Products