import { useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { FiPlus, FiEdit2, FiTrash2, FiX, FiSearch } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext.jsx';
import { useMenu } from '../../hooks/useMenu.js';
import { useCategories } from '../../hooks/useCategories.js';
import ImageUpload from '../../components/common/ImageUpload.jsx';
import ConfirmDialog from '../../components/common/ConfirmDialog.jsx';
import EmptyState from '../../components/common/EmptyState.jsx';

export default function RestaurantMenuManagement() {
  const { user } = useAuth();
  const { categories } = useCategories();
  const { foods, addFood, updateFood, deleteFood } = useMenu();
  const restaurantId = user?.restaurantId || user?.id;

  const emptyForm = { name: '', description: '', price: '', category: categories[0]?.name || '', veg: true, available: true, image: '' };
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [deleteId, setDeleteId] = useState(null);
  const [query, setQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');

  const myFoods = useMemo(() => {
    let list = foods.filter((f) => f.restaurantId === restaurantId);
    if (categoryFilter !== 'All') list = list.filter((f) => f.category === categoryFilter);
    if (query) list = list.filter((f) => f.name.toLowerCase().includes(query.toLowerCase()));
    return list;
  }, [foods, restaurantId, categoryFilter, query]);

  const openAdd = () => {
    setForm(emptyForm);
    setEditingId(null);
    setShowForm(true);
  };

  const openEdit = (item) => {
    setForm({ name: item.name, description: item.description, price: item.price, category: item.category, veg: item.veg, available: item.available !== false, image: item.image });
    setEditingId(item.id);
    setShowForm(true);
  };

  const submit = (e) => {
    e.preventDefault();
    if (!form.name || !form.price) return toast.error('Name and price are required');
    if (editingId) {
      updateFood(editingId, { ...form, price: Number(form.price) });
      toast.success('Food item updated');
    } else {
      addFood({
        restaurantId,
        restaurantName: user?.restaurantName || 'Your Restaurant',
        ...form,
        price: Number(form.price),
        image: form.image || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&q=80',
      });
      toast.success('Food item added');
    }
    setShowForm(false);
  };

  const remove = () => {
    deleteFood(deleteId);
    setDeleteId(null);
    toast.success('Food item removed');
  };

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold">Menu</h1>
          <p className="text-sm text-char/50">{myFoods.length} items on your menu</p>
        </div>
        <button onClick={openAdd} className="btn-primary">
          <FiPlus size={15} /> Add Food
        </button>
      </div>

      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="flex flex-1 items-center gap-2 rounded-full bg-white px-4 py-2.5 shadow-card sm:max-w-xs">
          <FiSearch className="text-char/40" size={15} />
          <input placeholder="Search food items…" value={query} onChange={(e) => setQuery(e.target.value)} className="w-full bg-transparent text-sm outline-none" />
        </div>
        <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)} className="input sm:max-w-[200px]">
          <option value="All">All categories</option>
          {categories.map((c) => (
            <option key={c.id} value={c.name}>{c.name}</option>
          ))}
        </select>
      </div>

      {myFoods.length === 0 ? (
        <EmptyState title="No dishes yet" message="Add your first menu item to start receiving orders." action={<button onClick={openAdd} className="btn-primary mt-2">Add Food</button>} />
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {myFoods.map((item) => (
            <div key={item.id} className="card overflow-hidden">
              <img src={item.image} alt={item.name} className="h-32 w-full object-cover" />
              <div className="p-4">
                <div className="flex items-start justify-between">
                  <p className="font-display font-semibold">{item.name}</p>
                  <p className="font-bold">₹{item.price}</p>
                </div>
                <p className="mt-1 text-xs text-char/45">{item.category}</p>
                <div className="mt-3 flex items-center justify-between">
                  <div className="flex gap-2">
                    <span className={`badge ${item.veg ? 'bg-basil-50 text-basil' : 'bg-chili-50 text-chili'}`}>{item.veg ? 'Veg' : 'Non-Veg'}</span>
                    {item.available === false && <span className="badge bg-char/5 text-char/40">Unavailable</span>}
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => openEdit(item)} className="flex h-8 w-8 items-center justify-center rounded-full bg-char/5 text-char/60">
                      <FiEdit2 size={13} />
                    </button>
                    <button onClick={() => setDeleteId(item.id)} className="flex h-8 w-8 items-center justify-center rounded-full bg-chili-50 text-chili">
                      <FiTrash2 size={13} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-char/50 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-white p-6">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-display text-lg font-bold">{editingId ? 'Edit food item' : 'Add food item'}</h3>
              <button onClick={() => setShowForm(false)}>
                <FiX size={20} />
              </button>
            </div>
            <form onSubmit={submit} className="space-y-4">
              <ImageUpload label="Food image" initialPreview={form.image} onChange={(dataUrl) => setForm({ ...form, image: dataUrl })} />
              <div>
                <label className="label">Food name</label>
                <input className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              </div>
              <div>
                <label className="label">Description</label>
                <textarea className="input" rows={2} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="label">Price (₹)</label>
                  <input type="number" className="input" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
                </div>
                <div>
                  <label className="label">Category</label>
                  <select className="input" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                    {categories.map((c) => (
                      <option key={c.id} value={c.name}>{c.name}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <label className="flex items-center gap-2 text-sm">
                  <input type="checkbox" checked={form.veg} onChange={(e) => setForm({ ...form, veg: e.target.checked })} className="h-4 w-4 accent-basil" /> Veg
                </label>
                <label className="flex items-center gap-2 text-sm">
                  <input type="checkbox" checked={form.available} onChange={(e) => setForm({ ...form, available: e.target.checked })} className="h-4 w-4 accent-chili" /> Available
                </label>
              </div>
              <button type="submit" className="btn-primary w-full">
                {editingId ? 'Save Changes' : 'Add Food'}
              </button>
            </form>
          </div>
        </div>
      )}

      <ConfirmDialog open={!!deleteId} title="Delete this food item?" message="Customers won't be able to order it anymore." confirmLabel="Delete" danger onConfirm={remove} onCancel={() => setDeleteId(null)} />
    </div>
  );
}
