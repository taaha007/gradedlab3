import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [products, setProducts] = useState([])
  const [search, setSearch] = useState('')      
  const [loading, setLoading] = useState(true)     

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then(res => res.json())
      .then(data => {
        setProducts(data)
        setLoading(false)
      })
  }, [])

  const filtered = products.filter(product =>
    product.title.toLowerCase().includes(search.toLowerCase())
  )


  if (loading) {
    return <h1>loading...</h1>
  }

  return (
    <div>
      <h1>Product Catalog</h1>

      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div>
        {filtered.map(product => (
          <div key={product.id} className="card">
            <img src={product.image} alt={product.title} />
            <h3>{product.title}</h3>
            <p>${product.price}</p>
          </div>
        ))}
      </div>
       {filtered.length === 0 && <p>No products found</p>}
    </div>
  )
}

export default App