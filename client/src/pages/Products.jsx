
import { useEffect, useState } from 'react';
import axios from 'axios';
import {
  Package, Plus, Search, RefreshCw, X,
  Pencil, Trash2, Boxes, TrendingDown
} from 'lucide-react';

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const emptyForm = {
    name: '',
    sku: '',
    category: '',
    price: '',
    quantity: '',
    minStock: '5',
    description: ''
  };

  const [formData, setFormData] = useState(emptyForm);

  const getHeaders = () => ({
    Authorization: `Bearer ${localStorage.getItem('token')}`
  });

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError('');

      const response = await axios.get(
        'https://intelligent-business-operations-api.onrender.com/api/products',
        { headers: getHeaders() }
      );

      setProducts(response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const openAddForm = () => {
    setEditingId(null);
    setFormData(emptyForm);
    setError('');
    setShowForm(true);
  };

  const openEditForm = (product) => {
    setEditingId(product._id);
    setFormData({
      name: product.name || '',
      sku: product.sku || '',
      category: product.category || '',
      price: product.price ?? '',
      quantity: product.quantity ?? '',
      minStock: product.minStock ?? 5,
      description: product.description || ''
    });
    setError('');
    setShowForm(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError('');
      setSuccess('');

      const payload = {
        ...formData,
        price: Number(formData.price),
        quantity: Number(formData.quantity),
        minStock: Number(formData.minStock)
      };

      if (editingId) {
        const response = await axios.put(
          `https://intelligent-business-operations-api.onrender.com/api/products/${editingId}`,
          payload,
          { headers: getHeaders() }
        );

        setSuccess(response.data.message || 'Product updated successfully!');
      } else {
        const response = await axios.post(
          'https://intelligent-business-operations-api.onrender.com/api/products',
          payload,
          { headers: getHeaders() }
        );

        setSuccess(response.data.message || 'Product added successfully!');
      }

      setShowForm(false);
      setEditingId(null);
      setFormData(emptyForm);
      await fetchProducts();

    } catch (err) {
      setError(err.response?.data?.message || 'Unable to save product');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this product?'
    );

    if (!confirmed) return;

    try {
      setError('');
      setSuccess('');

      const response = await axios.delete(
        `https://intelligent-business-operations-api.onrender.com/api/products/${id}`,
        { headers: getHeaders() }
      );

      setSuccess(response.data.message || 'Product deleted successfully!');
      await fetchProducts();

    } catch (err) {
      setError(err.response?.data?.message || 'Unable to delete product');
    }
  };

  const filteredProducts = products.filter((product) =>
    `${product.name} ${product.sku} ${product.category}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const totalStock = products.reduce(
    (total, product) => total + Number(product.quantity || 0), 0
  );

  const lowStock = products.filter(
    (product) => Number(product.quantity) <= Number(product.minStock)
  ).length;

  return (
    <div className="min-h-screen bg-slate-50 p-6 lg:p-8">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Products</h1>
            <p className="mt-2 text-sm text-slate-500">
              Manage and monitor your business products.
            </p>
          </div>

          <div className="flex gap-3">
            <button
              onClick={fetchProducts}
              className="flex items-center gap-2 rounded-xl border bg-white px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-100"
            >
              <RefreshCw size={17} /> Refresh
            </button>

            <button
              onClick={openAddForm}
              className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
            >
              <Plus size={18} /> Add Product
            </button>
          </div>
        </div>

        {/* Messages */}
        {success && (
          <div className="mb-5 rounded-xl border border-green-200 bg-green-50 p-3 text-sm text-green-700">
            {success}
          </div>
        )}

        {error && !showForm && (
          <div className="mb-5 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
            {error}
          </div>
        )}

        {/* Statistics */}
        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border bg-white p-5 shadow-sm">
            <Package className="mb-3 text-blue-600" size={25} />
            <p className="text-sm text-slate-500">Total Products</p>
            <h2 className="mt-1 text-2xl font-bold">{products.length}</h2>
          </div>

          <div className="rounded-2xl border bg-white p-5 shadow-sm">
            <Boxes className="mb-3 text-purple-600" size={25} />
            <p className="text-sm text-slate-500">Total Stock Units</p>
            <h2 className="mt-1 text-2xl font-bold">{totalStock}</h2>
          </div>

          <div className="rounded-2xl border bg-white p-5 shadow-sm">
            <TrendingDown className="mb-3 text-amber-600" size={25} />
            <p className="text-sm text-slate-500">Low Stock Products</p>
            <h2 className="mt-1 text-2xl font-bold text-amber-600">{lowStock}</h2>
          </div>
        </div>

        {/* Table */}
        <div className="rounded-2xl border bg-white p-6 shadow-sm">
          <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-lg font-bold text-slate-900">Product Inventory</h2>
              <p className="mt-1 text-sm text-slate-500">
                View and manage all your products.
              </p>
            </div>

            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search products..."
                className="w-full rounded-xl border py-3 pl-10 pr-4 text-sm outline-none focus:border-blue-500 sm:w-64"
              />
            </div>
          </div>

          {loading ? (
            <p className="py-12 text-center text-slate-500">Loading products...</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[850px] text-left">
                <thead>
                  <tr className="border-b text-xs uppercase tracking-wider text-slate-500">
                    <th className="px-4 py-4">Product</th>
                    <th className="px-4 py-4">SKU</th>
                    <th className="px-4 py-4">Category</th>
                    <th className="px-4 py-4">Price</th>
                    <th className="px-4 py-4">Quantity</th>
                    <th className="px-4 py-4">Status</th>
                    <th className="px-4 py-4">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredProducts.length === 0 ? (
                    <tr>
                      <td colSpan="7" className="py-12 text-center text-sm text-slate-500">
                        No products found.
                      </td>
                    </tr>
                  ) : (
                    filteredProducts.map((product) => (
                      <tr key={product._id} className="border-b hover:bg-slate-50">
                        <td className="px-4 py-4 font-semibold text-slate-800">
                          {product.name}
                        </td>
                        <td className="px-4 py-4 text-sm text-slate-500">{product.sku}</td>
                        <td className="px-4 py-4 text-sm">{product.category}</td>
                        <td className="px-4 py-4 text-sm font-medium">
                          ₹{Number(product.price).toLocaleString('en-IN')}
                        </td>
                        <td className="px-4 py-4 text-sm">{product.quantity}</td>
                        <td className="px-4 py-4">
                          {Number(product.quantity) <= Number(product.minStock) ? (
                            <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">
                              Low Stock
                            </span>
                          ) : (
                            <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
                              In Stock
                            </span>
                          )}
                        </td>
                        <td className="px-4 py-4">
                          <div className="flex gap-2">
                            <button
                              onClick={() => openEditForm(product)}
                              title="Edit product"
                              className="rounded-lg bg-blue-50 p-2 text-blue-600 hover:bg-blue-100"
                            >
                              <Pencil size={16} />
                            </button>

                            <button
                              onClick={() => handleDelete(product._id)}
                              title="Delete product"
                              className="rounded-lg bg-red-50 p-2 text-red-600 hover:bg-red-100"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Add / Edit Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-900/50 p-4 backdrop-blur-sm">
          <div className="my-6 w-full max-w-2xl rounded-2xl bg-white p-6 shadow-2xl sm:p-8">

            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  {editingId ? 'Edit Product' : 'Add New Product'}
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Enter the product information below.
                </p>
              </div>

              <button
                onClick={() => {
                  setShowForm(false);
                  setError('');
                }}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
              >
                <X size={22} />
              </button>
            </div>

            {error && (
              <div className="mb-4 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                <div>
                  <label className="mb-2 block text-sm font-semibold">Product Name *</label>
                  <input
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Enter product name"
                    className="w-full rounded-xl border px-4 py-3 text-sm outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold">SKU *</label>
                  <input
                    name="sku"
                    value={formData.sku}
                    onChange={handleChange}
                    required
                    placeholder="Example: PRD001"
                    className="w-full rounded-xl border px-4 py-3 text-sm outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold">Category *</label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    required
                    className="w-full rounded-xl border bg-white px-4 py-3 text-sm outline-none focus:border-blue-500"
                  >
                    <option value="">Select Category</option>
                    <option value="Groceries">Groceries</option>
                    <option value="Beverages">Beverages</option>
                    <option value="Dairy">Dairy</option>
                    <option value="Snacks">Snacks</option>
                    <option value="Personal Care">Personal Care</option>
                    <option value="Household">Household</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold">Price (₹) *</label>
                  <input
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleChange}
                    min="0"
                    step="0.01"
                    required
                    placeholder="Enter price"
                    className="w-full rounded-xl border px-4 py-3 text-sm outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold">Quantity *</label>
                  <input
                    type="number"
                    name="quantity"
                    value={formData.quantity}
                    onChange={handleChange}
                    min="0"
                    step="1"
                    required
                    placeholder="Enter quantity"
                    className="w-full rounded-xl border px-4 py-3 text-sm outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold">Minimum Stock</label>
                  <input
                    type="number"
                    name="minStock"
                    value={formData.minStock}
                    onChange={handleChange}
                    min="0"
                    step="1"
                    className="w-full rounded-xl border px-4 py-3 text-sm outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold">Description</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows="3"
                  placeholder="Enter product description..."
                  className="w-full resize-none rounded-xl border px-4 py-3 text-sm outline-none focus:border-blue-500"
                />
              </div>

              <div className="flex flex-col-reverse justify-end gap-3 border-t pt-5 sm:flex-row">
                <button
                  type="button"
                  onClick={() => {
                    setShowForm(false);
                    setError('');
                  }}
                  className="rounded-xl border px-5 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
                >
                  {saving
                    ? 'Saving...'
                    : editingId
                      ? 'Update Product'
                      : 'Save Product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Products;
