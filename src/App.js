import React, { useState, useEffect } from 'react';

const API = 'http://localhost:8080/products';

function App() {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [quantity, setQuantity] = useState('');
  const [search, setSearch] = useState('');
  const [editId, setEditId] = useState(null);
  const [editData, setEditData] = useState({});

  useEffect(() => { fetchProducts(); }, []);

  const fetchProducts = () => {
    fetch(API).then(r => r.json()).then(setProducts);
  };

  const addProduct = () => {
    if (!name || !price || !quantity) return alert('Sab fields bharein!');
    fetch(API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, price: parseFloat(price), quantity: parseInt(quantity), sold: false, available: true })
    }).then(() => { fetchProducts(); setName(''); setPrice(''); setQuantity(''); });
  };

  const deleteProduct = (id) => {
    if (window.confirm('Delete karna chahte ho?'))
      fetch(`${API}/${id}`, { method: 'DELETE' }).then(fetchProducts);
  };

  const toggleSold = (p) => {
    fetch(`${API}/${p.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...p, sold: !p.sold })
    }).then(() => fetchProducts());
  };

  const toggleAvailable = (p) => {
    fetch(`${API}/${p.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...p, available: !p.available })
    }).then(() => fetchProducts());
  };

  const startEdit = (p) => { setEditId(p.id); setEditData(p); };

  const saveEdit = () => {
    fetch(`${API}/${editId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(editData)
    }).then(() => { setEditId(null); fetchProducts(); });
  };

  const searchProducts = () => {
    if (!search) return fetchProducts();
    fetch(`${API}/search?name=${search}`).then(r => r.json()).then(setProducts);
  };

  return (
    <div style={{ maxWidth: '1000px', margin: '40px auto', fontFamily: 'Arial', padding: '0 20px' }}>
      <h1 style={{ color: '#2c3e50', borderBottom: '3px solid #3498db', paddingBottom: '10px' }}>
        Ecommerce Products Manager
      </h1>

      {/* Add Product */}
      <div style={{ background: '#f8f9fa', padding: '20px', borderRadius: '8px', marginBottom: '20px', border: '1px solid #dee2e6' }}>
        <h2 style={{ margin: '0 0 15px', color: '#495057' }}>Add Product</h2>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <input placeholder="Name" value={name} onChange={e => setName(e.target.value)}
            style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ced4da', flex: 1 }} />
          <input placeholder="Price" value={price} onChange={e => setPrice(e.target.value)}
            style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ced4da', flex: 1 }} />
          <input placeholder="Quantity" value={quantity} onChange={e => setQuantity(e.target.value)}
            style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ced4da', flex: 1 }} />
          <button onClick={addProduct}
            style={{ background: '#28a745', color: 'white', padding: '8px 20px', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
            Add
          </button>
        </div>
      </div>

      {/* Search */}
      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
        <input placeholder="Search by name..." value={search} onChange={e => setSearch(e.target.value)}
          style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ced4da', flex: 1 }} />
        <button onClick={searchProducts}
          style={{ background: '#007bff', color: 'white', padding: '8px 20px', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
          Search
        </button>
        <button onClick={() => { setSearch(''); fetchProducts(); }}
          style={{ background: '#6c757d', color: 'white', padding: '8px 20px', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
          Reset
        </button>
      </div>

      {/* Products Table */}
      <table style={{ width: '100%', borderCollapse: 'collapse', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
        <thead>
          <tr style={{ background: '#2c3e50', color: 'white' }}>
            <th style={{ padding: '12px' }}>ID</th>
            <th style={{ padding: '12px' }}>Name</th>
            <th style={{ padding: '12px' }}>Price</th>
            <th style={{ padding: '12px' }}>Qty</th>
            <th style={{ padding: '12px' }}>Status</th>
            <th style={{ padding: '12px' }}>Stock</th>
            <th style={{ padding: '12px' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map(p => (
            <tr key={p.id} style={{ borderBottom: '1px solid #dee2e6', textAlign: 'center', background: p.sold ? '#fff3cd' : 'white' }}>
              {editId === p.id ? (
                <>
                  <td style={{ padding: '8px' }}>{p.id}</td>
                  <td><input value={editData.name} onChange={e => setEditData({...editData, name: e.target.value})}
                    style={{ padding: '4px', width: '90%' }} /></td>
                  <td><input value={editData.price} onChange={e => setEditData({...editData, price: e.target.value})}
                    style={{ padding: '4px', width: '90%' }} /></td>
                  <td><input value={editData.quantity} onChange={e => setEditData({...editData, quantity: e.target.value})}
                    style={{ padding: '4px', width: '90%' }} /></td>
                  <td colSpan="2"></td>
                  <td style={{ padding: '8px' }}>
                    <button onClick={saveEdit} style={{ background: '#28a745', color: 'white', border: 'none', padding: '4px 10px', borderRadius: '4px', cursor: 'pointer', marginRight: '4px' }}>Save</button>
                    <button onClick={() => setEditId(null)} style={{ background: '#6c757d', color: 'white', border: 'none', padding: '4px 10px', borderRadius: '4px', cursor: 'pointer' }}>Cancel</button>
                  </td>
                </>
              ) : (
                <>
                  <td style={{ padding: '10px' }}>{p.id}</td>
                  <td style={{ padding: '10px' }}>{p.name}</td>
                  <td style={{ padding: '10px' }}>Rs. {p.price}</td>
                  <td style={{ padding: '10px' }}>{p.quantity}</td>
                  <td style={{ padding: '10px' }}>
                    <button onClick={() => toggleSold(p)}
                      style={{ background: p.sold ? '#dc3545' : '#17a2b8', color: 'white', border: 'none', padding: '4px 10px', borderRadius: '4px', cursor: 'pointer' }}>
                      {p.sold ? 'Sold' : 'Available'}
                    </button>
                  </td>
                  <td style={{ padding: '10px' }}>
                    <button onClick={() => toggleAvailable(p)}
                      style={{ background: p.available ? '#28a745' : '#dc3545', color: 'white', border: 'none', padding: '4px 10px', borderRadius: '4px', cursor: 'pointer' }}>
                      {p.available ? 'In Stock' : 'Out of Stock'}
                    </button>
                  </td>
                  <td style={{ padding: '10px' }}>
                    <button onClick={() => startEdit(p)}
                      style={{ background: '#ffc107', color: 'black', border: 'none', padding: '4px 10px', borderRadius: '4px', cursor: 'pointer', marginRight: '4px' }}>
                      Edit
                    </button>
                    <button onClick={() => deleteProduct(p.id)}
                      style={{ background: '#dc3545', color: 'white', border: 'none', padding: '4px 10px', borderRadius: '4px', cursor: 'pointer' }}>
                      Delete
                    </button>
                  </td>
                </>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;