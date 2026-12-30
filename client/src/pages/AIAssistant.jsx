
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import {
  Bot,
  Send,
  User,
  ArrowLeft,
  TrendingUp,
  IndianRupee,
  Package,
  Lightbulb,
  LoaderCircle
} from 'lucide-react';

function AIAssistant() {
  const [sales, setSales] = useState([]);
  const [products, setProducts] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [question, setQuestion] = useState('');
  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      text: 'Hello! I am your Business Assistant. Ask me about sales, expenses, profit or inventory.'
    }
  ]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem('token');

        const config = {
          headers: { Authorization: `Bearer ${token}` }
        };

        const [salesRes, productsRes, expensesRes] = await Promise.all([
          axios.get('https://intelligent-business-operations-api.onrender.com/api/sales', config),
          axios.get('https://intelligent-business-operations-api.onrender.com/api/products', config),
          axios.get('https://intelligent-business-operations-api.onrender.com/api/expenses', config)
        ]);

        const getList = (data, key) => {
          if (Array.isArray(data)) return data;
          if (Array.isArray(data?.[key])) return data[key];
          return [];
        };

        setSales(getList(salesRes.data, 'sales'));
        setProducts(getList(productsRes.data, 'products'));
        setExpenses(getList(expensesRes.data, 'expenses'));
      } catch (error) {
        console.error('Unable to load business data:', error);
        setMessages(prev => [
          ...prev,
          {
            sender: 'bot',
            text: 'Unable to load business data. Please check your login and backend connection.'
          }
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const totalRevenue = sales.reduce(
    (sum, sale) => sum + Number(sale.totalAmount || 0), 0
  );

  const totalExpenses = expenses.reduce(
    (sum, expense) => sum + Number(expense.amount || 0), 0
  );

  const lowStock = products.filter(
    product => Number(product.quantity || 0) <= Number(product.minStock || 0)
  );

  const outOfStock = products.filter(
    product => Number(product.quantity || 0) === 0
  );

  const generateAnswer = (text) => {
    const q = text.toLowerCase();

    if (q.includes('sale') || q.includes('revenue') || q.includes('income')) {
      return `Your total sales revenue is ₹${totalRevenue.toLocaleString('en-IN')}. You have recorded ${sales.length} sales transactions.`;
    }

    if (q.includes('expense') || q.includes('cost') || q.includes('spend')) {
      return `Your total recorded expenses are ₹${totalExpenses.toLocaleString('en-IN')}. You have ${expenses.length} expense records.`;
    }

    if (q.includes('profit') || q.includes('loss')) {
      const profit = totalRevenue - totalExpenses;
      return `Your revenue minus recorded expenses is ₹${profit.toLocaleString('en-IN')}. This is a basic estimate, not full accounting profit.`;
    }

    if (q.includes('stock') || q.includes('inventory') || q.includes('product')) {
      return `You currently have ${products.length} products. ${lowStock.length} products need restocking, and ${outOfStock.length} products are out of stock.`;
    }

    if (q.includes('recommend') || q.includes('suggest') || q.includes('improve')) {
      if (lowStock.length > 0) {
        return `Recommendation: Restock these products soon: ${lowStock.map(p => p.name).join(', ')}. This can help avoid stock shortages.`;
      }
      return 'Your products are currently above their minimum stock levels. Continue monitoring sales and expenses regularly.';
    }

    if (q.includes('summary') || q.includes('performance')) {
      return `Business Summary:\nTotal Revenue: ₹${totalRevenue.toLocaleString('en-IN')}\nTotal Expenses: ₹${totalExpenses.toLocaleString('en-IN')}\nEstimated Balance: ₹${(totalRevenue - totalExpenses).toLocaleString('en-IN')}\nProducts: ${products.length}\nLow Stock: ${lowStock.length}\nSales Transactions: ${sales.length}`;
    }

    return 'Please ask me about Sales, Revenue, Expenses, Profit, Inventory or Business Performance.';
  };

  const handleSend = () => {
    if (!question.trim() || loading) return;

    const userQuestion = question.trim();

    setMessages(prev => [
      ...prev,
      { sender: 'user', text: userQuestion },
      { sender: 'bot', text: generateAnswer(userQuestion) }
    ]);

    setQuestion('');
  };

  const suggestions = [
    'What is my total sales revenue?',
    'How much are my expenses?',
    'What is my current profit?',
    'Which products need restocking?',
    'Give me a business performance summary.'
  ];

  return (
    <div className="min-h-screen bg-slate-100 p-4 md:p-8">

      <div className="max-w-6xl mx-auto">

        <div className="flex items-center gap-3 mb-8">
          <Link
            to="/dashboard"
            className="p-3 bg-white rounded-xl shadow-sm hover:bg-slate-200"
          >
            <ArrowLeft size={20} />
          </Link>

          <div>
            <h1 className="text-2xl font-bold text-slate-800">
              Business AI Assistant
            </h1>
            <p className="text-sm text-slate-500">
              Your business insights and decision support
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-7">

          <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200">
            <div className="flex justify-between items-center">
              <p className="text-sm text-slate-500">Total Revenue</p>
              <IndianRupee className="text-green-600" />
            </div>
            <h2 className="text-2xl font-bold mt-3 text-slate-800">
              ₹{totalRevenue.toLocaleString('en-IN')}
            </h2>
          </div>

          <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200">
            <div className="flex justify-between items-center">
              <p className="text-sm text-slate-500">Total Expenses</p>
              <TrendingUp className="text-red-500" />
            </div>
            <h2 className="text-2xl font-bold mt-3 text-slate-800">
              ₹{totalExpenses.toLocaleString('en-IN')}
            </h2>
          </div>

          <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200">
            <div className="flex justify-between items-center">
              <p className="text-sm text-slate-500">Products</p>
              <Package className="text-blue-600" />
            </div>
            <h2 className="text-2xl font-bold mt-3 text-slate-800">
              {products.length}
            </h2>
            <p className="text-xs text-orange-500 mt-1">
              {lowStock.length} products need restocking
            </p>
          </div>

        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">

          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-5 text-white flex items-center gap-3">
            <div className="p-3 bg-white/20 rounded-xl">
              <Bot size={28} />
            </div>
            <div>
              <h2 className="font-bold text-lg">Business Assistant</h2>
              <p className="text-sm text-blue-100">
                Ask questions about your business data
              </p>
            </div>
          </div>

          <div className="p-5">

            <div className="min-h-64 max-h-96 overflow-y-auto space-y-4 mb-6">

              {loading && (
                <div className="flex items-center gap-2 text-slate-500">
                  <LoaderCircle className="animate-spin" size={18} />
                  Loading business data...
                </div>
              )}

              {messages.map((message, index) => (
                <div
                  key={index}
                  className={`flex gap-3 ${
                    message.sender === 'user'
                      ? 'justify-end'
                      : 'justify-start'
                  }`}
                >
                  {message.sender === 'bot' && (
                    <div className="w-9 h-9 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">
                      <Bot size={20} />
                    </div>
                  )}

                  <div
                    className={`max-w-[80%] p-4 rounded-2xl text-sm whitespace-pre-line ${
                      message.sender === 'user'
                        ? 'bg-blue-600 text-white'
                        : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {message.text}
                  </div>

                  {message.sender === 'user' && (
                    <div className="w-9 h-9 rounded-full bg-slate-200 text-slate-600 flex items-center justify-center shrink-0">
                      <User size={20} />
                    </div>
                  )}
                </div>
              ))}

            </div>

            <div className="border-t border-slate-200 pt-5">

              <div className="flex items-center gap-2 mb-4">
                <Lightbulb size={18} className="text-yellow-500" />
                <p className="text-sm font-semibold text-slate-700">
                  Suggested Questions
                </p>
              </div>

              <div className="flex flex-wrap gap-2 mb-5">
                {suggestions.map((item, index) => (
                  <button
                    key={index}
                    onClick={() => setQuestion(item)}
                    className="text-xs md:text-sm px-3 py-2 bg-blue-50 text-blue-700 rounded-full hover:bg-blue-100 transition"
                  >
                    {item}
                  </button>
                ))}
              </div>

              <div className="flex gap-3">
                <input
                  type="text"
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleSend();
                  }}
                  placeholder="Ask your business question..."
                  className="flex-1 min-w-0 border border-slate-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                />

                <button
                  onClick={handleSend}
                  disabled={loading || !question.trim()}
                  className="px-5 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 disabled:opacity-50"
                >
                  <Send size={20} />
                </button>
              </div>

            </div>
          </div>
        </div>

        <p className="text-center text-xs text-slate-400 mt-6">
          Intelligent Business Operations and Decision-Making System
        </p>

      </div>
    </div>
  );
}

export default AIAssistant;
