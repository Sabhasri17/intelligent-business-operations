
import { useEffect, useState } from 'react';
import axios from 'axios';
import {
  ShoppingCart,
  IndianRupee,
  Receipt,
  Package,
  Plus,
  RefreshCw,
  X,
  CheckCircle,
  Search
} from 'lucide-react';

function Sales() {
  const [products, setProducts] = useState([]);
  const [sales, setSales] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [productId, setProductId] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const token = localStorage.getItem('token');

  const headers = {
    Authorization: `Bearer ${token}`
  };

  const fetchData = async () => {
    try {
      setLoading(true);

      const [productResponse, salesResponse] = await Promise.all([
        axios.get('https://intelligent-business-operations-api.onrender.com/api/products', { headers }),
        axios.get('https://intelligent-business-operations-api.onrender.com/api/sales', { headers })
      ]);

      setProducts(productResponse.data);
      setSales(salesResponse.data);
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to load sales data.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const selectedProduct = products.find(
    (product) => product._id === productId
  );

  const totalAmount = selectedProduct
    ? Number(selectedProduct.price) * Number(quantity || 0)
    : 0;

  const totalRevenue = sales.reduce(
    (sum, sale) => sum + Number(sale.totalAmount || 0),
    0
  );

  const totalItemsSold = sales.reduce(
    (sum, sale) => sum + Number(sale.quantity || 0),
    0
  );

  const handleCreateSale = async (e) => {
    e.preventDefault();

    if (!selectedProduct) {
      setError('Please select a product.');
      return;
    }

    if (Number(quantity) < 1 || Number(quantity) > selectedProduct.quantity) {
      setError('Please enter a valid quantity within available stock.');
      return;
    }

    try {
      setSaving(true);
      setError('');

      const response = await axios.post(
        'https://intelligent-business-operations-api.onrender.com/api/sales',
        {
          productId,
          quantity: Number(quantity)
        },
        { headers }
      );

      setMessage(response.data.message || 'Sale completed successfully!');
      setShowModal(false);
      setProductId('');
      setQuantity(1);

      await fetchData();
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to complete sale.');
    } finally {
      setSaving(false);
    }
  };

  const filteredSales = sales.filter((sale) =>
    `${sale.productName} ${sale.sku}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-50 p-6 lg:p-8">

      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">
            Sales Management
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Create sales, track revenue and monitor transactions.
          </p>
        </div>

        <div className="flex gap-3">
          <button
            onClick={fetchData}
            className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-100"
          >
            <RefreshCw size={17} />
            Refresh
          </button>

          <button
            onClick={() => {
              setMessage('');
              setError('');
              setShowModal(true);
            }}
            className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-700"
          >
            <Plus size={18} />
            New Sale
          </button>
        </div>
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

      <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">

        <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <span className="text-sm font-medium text-slate-500">Total Sales</span>
            <ShoppingCart className="text-blue-600" size={24} />
          </div>
          <h2 className="text-3xl font-bold text-slate-800">{sales.length}</h2>
          <p className="mt-2 text-xs text-slate-400">Completed transactions</p>
        </div>

        <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <span className="text-sm font-medium text-slate-500">Total Revenue</span>
            <IndianRupee className="text-emerald-600" size={24} />
          </div>
          <h2 className="text-3xl font-bold text-slate-800">
            ₹{totalRevenue.toLocaleString('en-IN')}
          </h2>
          <p className="mt-2 text-xs text-slate-400">Revenue from recorded sales</p>
        </div>

        <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <span className="text-sm font-medium text-slate-500">Items Sold</span>
            <Package className="text-violet-600" size={24} />
          </div>
          <h2 className="text-3xl font-bold text-slate-800">{totalItemsSold}</h2>
          <p className="mt-2 text-xs text-slate-400">Total product quantities sold</p>
        </div>

      </div>

      <div className="rounded-2xl border border-slate-100 bg-white shadow-sm">

        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 p-5">
          <div>
            <h2 className="text-lg font-bold text-slate-800">Sales History</h2>
            <p className="mt-1 text-sm text-slate-500">
              View all recorded transactions
            </p>
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3 top-3 text-slate-400" size={18} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search sales..."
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
                <th className="px-5 py-4">Quantity</th>
                <th className="px-5 py-4">Unit Price</th>
                <th className="px-5 py-4">Total Amount</th>
                <th className="px-5 py-4">Date</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr>
                  <td colSpan="6" className="py-10 text-center text-slate-500">
                    Loading sales...
                  </td>
                </tr>
              ) : filteredSales.length === 0 ? (
                <tr>
                  <td colSpan="6" className="py-10 text-center text-slate-500">
                    No sales recorded yet.
                  </td>
                </tr>
              ) : (
                filteredSales.map((sale) => (
                  <tr key={sale._id} className="hover:bg-slate-50">
                    <td className="px-5 py-4 font-semibold text-slate-800">
                      {sale.productName}
                    </td>
                    <td className="px-5 py-4 text-sm text-slate-500">
                      {sale.sku}
                    </td>
                    <td className="px-5 py-4 text-sm text-slate-700">
                      {sale.quantity}
                    </td>
                    <td className="px-5 py-4 text-sm text-slate-700">
                      ₹{Number(sale.unitPrice).toLocaleString('en-IN')}
                    </td>
                    <td className="px-5 py-4 font-bold text-emerald-700">
                      ₹{Number(sale.totalAmount).toLocaleString('en-IN')}
                    </td>
                    <td className="px-5 py-4 text-sm text-slate-500">
                      {new Date(sale.createdAt).toLocaleDateString('en-IN')}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">

            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-xl font-bold text-slate-800">
                Create New Sale
              </h2>
              <button
                onClick={() => setShowModal(false)}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleCreateSale}>

              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Select Product
              </label>

              <select
                value={productId}
                onChange={(e) => setProductId(e.target.value)}
                required
                className="mb-5 w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500"
              >
                <option value="">Choose a product</option>
                {products.filter((product) => product.quantity > 0).map((product) => (
                  <option key={product._id} value={product._id}>
                    {product.name} — Stock: {product.quantity}
                  </option>
                ))}
              </select>

              {selectedProduct && (
                <div className="mb-5 rounded-xl bg-blue-50 p-4 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-600">Unit Price</span>
                    <span className="font-bold text-slate-800">
                      ₹{Number(selectedProduct.price).toLocaleString('en-IN')}
                    </span>
                  </div>
                  <div className="mt-2 flex justify-between">
                    <span className="text-slate-600">Available Stock</span>
                    <span className="font-bold text-slate-800">
                      {selectedProduct.quantity}
                    </span>
                  </div>
                </div>
              )}

              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Quantity
              </label>

              <input
                type="number"
                min="1"
                max={selectedProduct?.quantity || undefined}
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                required
                className="mb-5 w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500"
              />

              <div className="mb-6 flex items-center justify-between rounded-xl bg-slate-50 p-4">
                <span className="font-semibold text-slate-600">Total Amount</span>
                <span className="text-2xl font-bold text-blue-700">
                  ₹{totalAmount.toLocaleString('en-IN')}
                </span>
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 rounded-xl border border-slate-200 py-3 font-semibold text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving || !selectedProduct}
                  className="flex-1 rounded-xl bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
                >
                  {saving ? 'Processing...' : 'Complete Sale'}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}

export default Sales;
