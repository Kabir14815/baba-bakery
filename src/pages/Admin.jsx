import React, { useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Trash2, Package, ShoppingCart, Users, ArrowLeft, Edit2, Check, X, UserPlus } from 'lucide-react';
import { ShopContext } from '../context/ShopContext';

const Admin = () => {
  const { products, orders, deleteProduct, updateStock, addProduct, employees, addEmployee, deleteEmployee } = useContext(ShopContext);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [pin, setPin] = useState('');
  const [activeTab, setActiveTab] = useState('products');
  
  // Stock Editing State
  const [editingId, setEditingId] = useState(null);
  const [editValue, setEditValue] = useState('');

  // New Employee State
  const [newEmployee, setNewEmployee] = useState({ name: '', role: '', email: '' });
  const [showAddEmployee, setShowAddEmployee] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    if (pin === '1234') {
      setIsAuthenticated(true);
    } else {
      alert('Invalid PIN');
    }
  };

  const startEditing = (product) => {
    setEditingId(product.id);
    setEditValue(product.stock);
  };

  const saveStock = (id) => {
    updateStock(id, editValue);
    setEditingId(null);
  };

  const cancelEditing = () => {
    setEditingId(null);
    setEditValue('');
  };

  const handleAddEmployee = (e) => {
    e.preventDefault();
    addEmployee(newEmployee);
    setNewEmployee({ name: '', role: '', email: '' });
    setShowAddEmployee(false);
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md">
          <h2 className="text-2xl font-black mb-6 text-center">Admin Access</h2>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-bold mb-2">Enter PIN</label>
              <input
                type="password"
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-black outline-none transition"
                placeholder="••••"
                maxLength={4}
              />
            </div>
            <button type="submit" className="w-full bg-black text-white py-3 rounded-lg font-bold hover:bg-gray-800 transition">
              Unlock Panel
            </button>
            <Link to="/" className="block text-center text-sm text-gray-500 hover:text-black mt-4">
              Return to Shop
            </Link>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 h-full w-64 bg-black text-white p-6 hidden md:flex flex-col">
        <div className="text-2xl font-black tracking-tighter uppercase mb-10">
          Jas<span className="text-blue-600">&</span>Mey
        </div>
        
        <nav className="space-y-2 flex-1">
          <button 
            onClick={() => setActiveTab('products')}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl font-bold transition ${activeTab === 'products' ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-white'}`}
          >
            <Package className="w-5 h-5" />
            <span>Products</span>
          </button>
          <button 
            onClick={() => setActiveTab('orders')}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl font-bold transition ${activeTab === 'orders' ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-white'}`}
          >
            <ShoppingCart className="w-5 h-5" />
            <span>Orders</span>
          </button>
          <button 
            onClick={() => setActiveTab('employees')}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl font-bold transition ${activeTab === 'employees' ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-white'}`}
          >
            <Users className="w-5 h-5" />
            <span>Employees</span>
          </button>
          <button 
            onClick={() => setActiveTab('customers')}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl font-bold transition ${activeTab === 'customers' ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-white'}`}
          >
            <Users className="w-5 h-5" />
            <span>Customers</span>
          </button>
        </nav>

        <Link to="/" className="flex items-center space-x-2 text-gray-500 hover:text-white transition mt-auto">
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Shop</span>
        </Link>
      </aside>

      {/* Main Content */}
      <main className="md:ml-64 p-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-black capitalize">{activeTab} Management</h1>
          {activeTab === 'products' && (
            <button className="bg-blue-600 text-white px-6 py-3 rounded-full font-bold flex items-center space-x-2 hover:bg-blue-700 transition shadow-lg">
              <Plus className="w-5 h-5" />
              <span>Add Product</span>
            </button>
          )}
          {activeTab === 'employees' && (
            <button 
              onClick={() => setShowAddEmployee(true)}
              className="bg-blue-600 text-white px-6 py-3 rounded-full font-bold flex items-center space-x-2 hover:bg-blue-700 transition shadow-lg"
            >
              <UserPlus className="w-5 h-5" />
              <span>Add Employee</span>
            </button>
          )}
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <div className="text-gray-500 text-sm font-bold uppercase mb-2">Total Products</div>
            <div className="text-4xl font-black">{products.length}</div>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <div className="text-gray-500 text-sm font-bold uppercase mb-2">Total Orders</div>
            <div className="text-4xl font-black">{orders.length}</div>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <div className="text-gray-500 text-sm font-bold uppercase mb-2">Total Revenue</div>
            <div className="text-4xl font-black text-green-500">
              ₹{orders.reduce((acc, order) => acc + order.total, 0).toLocaleString()}
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          {activeTab === 'products' && (
            <table className="w-full text-left">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="p-6 font-bold text-gray-500 uppercase text-xs tracking-wider">Product Name</th>
                  <th className="p-6 font-bold text-gray-500 uppercase text-xs tracking-wider">Category</th>
                  <th className="p-6 font-bold text-gray-500 uppercase text-xs tracking-wider">Price</th>
                  <th className="p-6 font-bold text-gray-500 uppercase text-xs tracking-wider">Stock</th>
                  <th className="p-6 font-bold text-gray-500 uppercase text-xs tracking-wider text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {products.map(product => (
                  <tr key={product.id} className="hover:bg-gray-50 transition">
                    <td className="p-6 font-bold text-gray-900 flex items-center space-x-3">
                      <img src={product.image} alt={product.name} className="w-10 h-10 rounded-lg object-cover bg-gray-100" />
                      <span>{product.name}</span>
                    </td>
                    <td className="p-6">
                      <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-xs font-bold uppercase">
                        {product.category}
                      </span>
                    </td>
                    <td className="p-6 font-medium">₹{product.price}</td>
                    <td className="p-6 font-medium">
                      {editingId === product.id ? (
                        <div className="flex items-center space-x-2">
                          <input 
                            type="number" 
                            value={editValue} 
                            onChange={(e) => setEditValue(e.target.value)}
                            className="w-20 p-1 border rounded"
                          />
                          <button onClick={() => saveStock(product.id)} className="text-green-500"><Check className="w-4 h-4" /></button>
                          <button onClick={cancelEditing} className="text-red-500"><X className="w-4 h-4" /></button>
                        </div>
                      ) : (
                        <div className="flex items-center space-x-2">
                          <span className={product.stock < 10 ? "text-red-500 font-bold" : ""}>{product.stock} units</span>
                          <button onClick={() => startEditing(product)} className="text-gray-400 hover:text-blue-500"><Edit2 className="w-3 h-3" /></button>
                        </div>
                      )}
                    </td>
                    <td className="p-6 text-right">
                      <button 
                        onClick={() => deleteProduct(product.id)}
                        className="text-gray-400 hover:text-red-500 transition p-2 rounded-full hover:bg-red-50"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {activeTab === 'orders' && (
            <table className="w-full text-left">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="p-6 font-bold text-gray-500 uppercase text-xs tracking-wider">Order ID</th>
                  <th className="p-6 font-bold text-gray-500 uppercase text-xs tracking-wider">Date</th>
                  <th className="p-6 font-bold text-gray-500 uppercase text-xs tracking-wider">Items</th>
                  <th className="p-6 font-bold text-gray-500 uppercase text-xs tracking-wider">Total</th>
                  <th className="p-6 font-bold text-gray-500 uppercase text-xs tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {orders.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="p-8 text-center text-gray-500">No orders found.</td>
                  </tr>
                ) : (
                  orders.map(order => (
                    <tr key={order.id} className="hover:bg-gray-50 transition">
                      <td className="p-6 font-mono text-sm text-gray-500">#{order.id}</td>
                      <td className="p-6 text-sm text-gray-600">{order.date}</td>
                      <td className="p-6">
                        <div className="flex flex-col space-y-1">
                          {order.items.map((item, idx) => (
                            <span key={idx} className="text-sm">
                              {item.quantity}x {item.name}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="p-6 font-bold">₹{order.total}</td>
                      <td className="p-6">
                        <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold uppercase">
                          {order.status}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          )}

          {activeTab === 'employees' && (
            <div className="p-6">
              {showAddEmployee && (
                <div className="mb-8 bg-gray-50 p-6 rounded-xl border border-gray-200">
                  <h3 className="font-bold text-lg mb-4">Add New Employee</h3>
                  <form onSubmit={handleAddEmployee} className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <input 
                      type="text" 
                      placeholder="Name" 
                      value={newEmployee.name}
                      onChange={e => setNewEmployee({...newEmployee, name: e.target.value})}
                      className="p-3 border rounded-lg"
                      required
                    />
                    <input 
                      type="text" 
                      placeholder="Role" 
                      value={newEmployee.role}
                      onChange={e => setNewEmployee({...newEmployee, role: e.target.value})}
                      className="p-3 border rounded-lg"
                      required
                    />
                    <input 
                      type="email" 
                      placeholder="Email" 
                      value={newEmployee.email}
                      onChange={e => setNewEmployee({...newEmployee, email: e.target.value})}
                      className="p-3 border rounded-lg"
                      required
                    />
                    <div className="md:col-span-3 flex justify-end space-x-3">
                      <button type="button" onClick={() => setShowAddEmployee(false)} className="px-6 py-2 text-gray-500 hover:text-black">Cancel</button>
                      <button type="submit" className="bg-black text-white px-6 py-2 rounded-lg font-bold">Save Employee</button>
                    </div>
                  </form>
                </div>
              )}

              <table className="w-full text-left">
                <thead className="bg-gray-50 border-b border-gray-100">
                  <tr>
                    <th className="p-6 font-bold text-gray-500 uppercase text-xs tracking-wider">Name</th>
                    <th className="p-6 font-bold text-gray-500 uppercase text-xs tracking-wider">Role</th>
                    <th className="p-6 font-bold text-gray-500 uppercase text-xs tracking-wider">Email</th>
                    <th className="p-6 font-bold text-gray-500 uppercase text-xs tracking-wider text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {employees.map(employee => (
                    <tr key={employee.id} className="hover:bg-gray-50 transition">
                      <td className="p-6 font-bold text-gray-900">{employee.name}</td>
                      <td className="p-6">
                        <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-bold uppercase">
                          {employee.role}
                        </span>
                      </td>
                      <td className="p-6 text-gray-600">{employee.email}</td>
                      <td className="p-6 text-right">
                        <button 
                          onClick={() => deleteEmployee(employee.id)}
                          className="text-gray-400 hover:text-red-500 transition p-2 rounded-full hover:bg-red-50"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'customers' && (
             <div className="p-12 text-center text-gray-500">
               <Users className="w-12 h-12 mx-auto mb-4 opacity-20" />
               <p className="text-lg font-medium">Customer management coming soon.</p>
             </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Admin;
