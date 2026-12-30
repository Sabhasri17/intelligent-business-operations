
import { useEffect, useState } from 'react';
import axios from 'axios';
import {
  Boxes,
  Package,
  AlertTriangle,
  XCircle,
  Search,
  RefreshCw,
  Edit,
  X,
  CheckCircle
} from 'lucide-react';

function Inventory() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [stockQuantity, setStockQuantity] = useState('');
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const token = localStorage.getItem('token');

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await axios.get(
        'https://intelligent-business-operations-api.onrender.com/api/products',
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );
      setProducts(response.data);
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to load inventory.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleUpdateStock = async (e) => {
    e.preventDefault();

    if (stockQuantity === '' || Number(stockQuantity) < 0) {
      setError('Enter a valid stock quantity.');
      return;
    }

    try {
      setSaving(true);
      const product = selectedProduct;

      await axios.put(
        `https://intelligent-business-operations-api.onrender.com/api/products/${product._id}`,
        {
          name: product.name,
          sku: product.sku,
          category: product.category,
          price: Number(product.price),
          quantity: Number(stockQuantity),
          minStock: Number(product.minStock ?? 5),
          description: product.description || ''
        },
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      setMessage('Stock updated successfully!');
      setSelectedProduct(null);
      setStockQuantity('');
      await fetchProducts();
    } catch (err) {
      setError(err.response?.data?.message || 'Stock update failed.');
    } finally {
      setSaving(false);
    }
  };

  const totalProducts = products.length;
  const totalUnits = products.reduce(
    (sum, product) => sum + Number(product.quantity || 0), 0
  );
  const lowStock = products.filter(
    (product) => product.quantity > 0 &&
      product.quantity <= (product.minStock ?? 5)
  ).length;
  const outOfStock = products.filter(
    (product) => Number(product.quantity) === 0
  ).length;

  const filteredProducts = products.filter((product) =>
    `${product.name} ${product.sku} ${product.category}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const getStatus = (product) => {
    if (Number(product.quantity) === 0) {
      return {
        label: 'Out of Stock',
        style: 'bg-red-100 text-red-700'
      };
    }

    if (product.quantity <= (product.minStock ?? 5)) {
      return {
        label: 'Low Stock',
        style: 'bg-amber-100 text-amber-700'
      };
    }

    return {
      label: 'In Stock',
      style: 'bg-emerald-100 text-emerald-700'
    };
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6 lg:p-8">

      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">
            Inventory Management
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Monitor stock levels and manage product availability.
          </p>
        </div>

        <button
          onClick={fetchProducts}
          className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 shadow-sm hover:bg-slate-100"
        >
          <RefreshCw size={17} />
          Refresh
        </button>
      </div>

      {message && (
        <div className="mb-5 flex items-center gap-2 rounded-xl bg-emerald-50 p-4 text-sm text-emerald-700">
          <CheckCircle size={18} />
          {message}
        </div>
      )}

      {error && (
        <div className="mb-5 flex items-center justify-between rounded-xl bg-red-50 p-4 text-sm text-red-700">
          {error}
          <button onClick={() => setError('')}>
            <X size={17} />
          </button>
        </div>
      )}

      <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

        <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <span className="text-sm font-medium text-slate-500">Total Products</span>
            <Package className="text-blue-600" size={23} />
          </div>
          <h2 className="text-3xl font-bold text-slate-800">{totalProducts}</h2>
        </div>

        <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <span className="text-sm font-medium text-slate-500">Total Stock Units</span>
            <Boxes className="text-violet-600" size={23} />
          </div>
          <h2 className="text-3xl font-bold text-slate-800">{totalUnits}</h2>
        </div>

        <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <span className="text-sm font-medium text-slate-500">Low Stock</span>
            <AlertTriangle className="text-amber-500" size={23} />
          </div>
          <h2 className="text-3xl font-bold text-slate-800">{lowStock}</h2>
        </div>

        <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <span className="text-sm font-medium text-slate-500">Out of Stock</span>
            <XCircle className="text-red-500" size={23} />
          </div>
          <h2 className="text-3xl font-bold text-slate-800">{outOfStock}</h2>
        </div>

      </div>

      <div className="rounded-2xl border border-slate-100 bg-white shadow-sm">

        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 p-5">
          <div>
            <h2 className="text-lg font-bold text-slate-800">Stock Overview</h2>
            <p className="mt-1 text-sm text-slate-500">
              Current stock details of all products
            </p>
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3 top-3 text-slate-400" size={18} />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products..."
              className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-blue-500"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[750px] text-left">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-5 py-4">Product</th>
                <th className="px-5 py-4">SKU</th>
                <th className="px-5 py-4">Category</th>
                <th className="px-5 py-4">Current Stock</th>
                <th className="px-5 py-4">Minimum Stock</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr>
                  <td colSpan="7" className="py-10 text-center text-slate-500">
                    Loading inventory...
                  </td>
                </tr>
              ) : filteredProducts.length === 0 ? (
                <tr>
                  <td colSpan="7" className="py-10 text-center text-slate-500">
                    No products found.
                  </td>
                </tr>
              ) : (
                filteredProducts.map((product) => {
                  const status = getStatus(product);

                  return (
                    <tr key={product._id} className="hover:bg-slate-50">
                      <td className="px-5 py-4 font-semibold text-slate-800">
                        {product.name}
                      </td>
                      <td className="px-5 py-4 text-sm text-slate-500">
                        {product.sku}
                      </td>
                      <td className="px-5 py-4 text-sm text-slate-600">
                        {product.category}
                      </td>
                      <td className="px-5 py-4 font-bold text-slate-800">
                        {product.quantity}
                      </td>
                      <td className="px-5 py-4 text-sm text-slate-600">
                        {product.minStock ?? 5}
                      </td>
                      <td className="px-5 py-4">
                        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${status.style}`}>
                          {status.label}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <button
                          onClick={() => {
                            setSelectedProduct(product);
                            setStockQuantity(String(product.quantity));
                            setMessage('');
                            setError('');
                          }}
                          className="flex items-center gap-2 rounded-lg bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700 hover:bg-blue-100"
                        >
                          <Edit size={14} />
                          Update Stock
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">

            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-xl font-bold text-slate-800">
                Update Stock
              </h2>
              <button
                onClick={() => setSelectedProduct(null)}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            <p className="mb-5 text-sm text-slate-500">
              Product: <span className="font-semibold text-slate-800">{selectedProduct.name}</span>
            </p>

            <form onSubmit={handleUpdateStock}>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                New Stock Quantity
              </label>

              <input
                type="number"
                min="0"
                value={stockQuantity}
                onChange={(e) => setStockQuantity(e.target.value)}
                required
                className="mb-5 w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500"
              />

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedProduct(null)}
                  className="flex-1 rounded-xl border border-slate-200 py-3 font-semibold text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="flex-1 rounded-xl bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
                >
                  {saving ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

    </div>
  );
}

export default Inventory;
