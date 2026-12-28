import { useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { FiPlus, FiEdit2, FiTrash2, FiX, FiSearch } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext.jsx';
import { useMenu } from '../../hooks/useMenu.js';
import ImageUpload from '../../components/common/ImageUpload.jsx';
import ConfirmDialog from '../../components/common/ConfirmDialog.jsx';
import EmptyState from '../../components/common/EmptyState.jsx';

const defaultCategories = [
  'Starters',
  'Main Course',
  'Rice & Biryani',
  'Breads',
  'Snacks',
  'Dessert',
  'Beverages',
  'Pizza',
  'Burger',
  'Biryani',
  'Dessert',
];

export default function RestaurantMenuManagement() {
  const { user } = useAuth();
  const restaurantId = user?.restaurantId || user?.id;
  const { foods, loading, loadError, reload, addFood, updateFood, deleteFood } = useMenu(restaurantId);
  const categories = useMemo(() => (
    [...new Set([
      ...defaultCategories,
      ...foods.map((food) => food.category).filter(Boolean),
    ])]
  ), [foods]);

  const emptyForm = { name: '', description: '', price: '', category: categories[0] || '', image: '', available: true, veg: true };
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [deleteId, setDeleteId] = useState(null);
  const [query, setQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [saving, setSaving] = useState(false);

  const myFoods = useMemo(() => {
    let list = restaurantId == null ? [] : foods;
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
    setForm({
      name: item.name,
      description: item.description,
      price: item.price,
      category: item.category,
      image: item.image,
      available: item.available !== false,
      veg: item.veg !== false,
    });
    setEditingId(item.id);
    setShowForm(true);
  };

  const submit = async(e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.price) return toast.error('Name and price are required');
    if (!form.category) return toast.error('Add a category before creating a food item');
    if (!restaurantId) return toast.error('Restaurant account is missing. Please sign in again.');
    setSaving(true);
    try {
      if (editingId) {
        await updateFood(editingId, { ...form, price: Number(form.price) }, restaurantId);
        toast.success('Food item updated');
      } else {
        await addFood({ restaurantId, ...form, price: Number(form.price) });
        toast.success('Food item added');
      }
      setShowForm(false);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Could not save food item.');
    } finally {
      setSaving(false);
    }
  };

  const remove = async () => {
    try {
      await deleteFood(deleteId, restaurantId);
      setDeleteId(null);
      toast.success('Food item removed');
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Could not delete food item.');
    }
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
          {categories.map((category) => (
            <option key={category} value={category}>{category}</option>
          ))}
        </select>
      </div>

      {loading ? (
        <div className="card p-8 text-center text-sm text-char/50">Loading menu items…</div>
      ) : loadError ? (
        <div className="card p-8 text-center">
          <p className="text-sm text-chili">{loadError}</p>
          <button type="button" onClick={reload} className="btn-primary mt-4">Retry</button>
        </div>
      ) : myFoods.length === 0 ? (
        <EmptyState title="No dishes yet" message="Add your first menu item to start receiving orders." action={<button onClick={openAdd} className="btn-primary mt-2">Add Food</button>} />
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {myFoods.map((item) => (
            <div key={item.id} className="card overflow-hidden">
              {item.image ? (
                <img src={item.image} alt={item.name} className="h-32 w-full object-cover" />
              ) : (
                <div className="flex h-32 items-center justify-center bg-char/[0.04] text-sm text-char/40">No image</div>
              )}
              <div className="p-4">
                <div className="flex items-start justify-between">
                  <p className="font-display font-semibold">{item.name}</p>
                  <p className="font-bold">₹{item.price}</p>
                </div>
                <p className="mt-1 text-xs text-char/45">{item.category}</p>
                <span className={`badge mt-2 ${item.veg ? 'bg-basil-50 text-basil' : 'bg-chili-50 text-chili'}`}>
                  {item.veg ? 'Veg' : 'Non-Veg'}
                </span>
                <div className="mt-3 flex items-center justify-between">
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
                <input className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
              </div>
              <div>
                <label className="label">Description</label>
                <textarea className="input" rows={2} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} required />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="label">Price (₹)</label>
                  <input type="number" min="1" step="1" className="input" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} required />
                </div>
                <div>
                  <label className="label">Category</label>
                  <select className="input" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} required>
                    <option value="" disabled>Select a category</option>
                    {categories.map((category) => (
                      <option key={category} value={category}>{category}</option>
                    ))}
                  </select>
                </div>
              </div>
              <label className="flex items-center gap-3 rounded-2xl border border-char/10 p-4">
                <input
                  type="checkbox"
                  checked={form.veg}
                  onChange={(e) => setForm({ ...form, veg: e.target.checked })}
                  className="h-4 w-4 accent-basil"
                />
                <span className="text-sm font-semibold">{form.veg ? 'Veg' : 'Non-Veg'}</span>
                <span className="ml-auto text-xs text-char/45">Toggle to change food type</span>
              </label>
              <button type="submit" disabled={saving} className="btn-primary w-full">
                {saving ? 'Saving…' : editingId ? 'Save Changes' : 'Add Food'}
              </button>
            </form>
          </div>
        </div>
      )}

      <ConfirmDialog open={!!deleteId} title="Delete this food item?" message="Customers won't be able to order it anymore." confirmLabel="Delete" danger onConfirm={remove} onCancel={() => setDeleteId(null)} />
    </div>
  );
}
