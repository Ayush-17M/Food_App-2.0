import { useState } from 'react';
import toast from 'react-hot-toast';
import { FiPlus, FiEdit2, FiTrash2 } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext.jsx';
import { useCategories } from '../../hooks/useCategories.js';
import ConfirmDialog from '../../components/common/ConfirmDialog.jsx';

export default function RestaurantCategories() {
  const { user } = useAuth();
  const restaurantId = user?.restaurantId || user?.id;
  const { categories, loading, addCategory, updateCategory, deleteCategory } = useCategories(restaurantId);
  const [name, setName] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [deleteId, setDeleteId] = useState(null);

  const submit = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    if (editingId) {
      updateCategory(editingId, { name });
      toast.success('Category updated');
      setEditingId(null);
    } else {
      addCategory(name);
      toast.success('Category added');
    }
    setName('');
  };

  const remove = () => {
    deleteCategory(deleteId);
    setDeleteId(null);
    toast.success('Category removed');
  };

  return (
    <div>
      <h1 className="mb-6 font-display text-2xl font-bold">Categories</h1>

      <form onSubmit={submit} className="card mb-6 flex flex-col gap-3 p-5 sm:flex-row">
        <input className="input flex-1" placeholder="Category name (e.g. Beverages)" value={name} onChange={(e) => setName(e.target.value)} />
        <button type="submit" className="btn-primary">
          <FiPlus size={15} /> {editingId ? 'Update' : 'Add Category'}
        </button>
      </form>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((c) => (
          <div key={c.id} className="card flex items-center justify-between p-4">
            <span className="flex items-center gap-2 text-sm font-semibold">
              <span className="text-xl">{c.emoji}</span> {c.name}
            </span>
            <div className="flex gap-2">
              <button
                onClick={() => {
                  setName(c.name);
                  setEditingId(c.id);
                }}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-char/5 text-char/60"
              >
                <FiEdit2 size={13} />
              </button>
              <button onClick={() => setDeleteId(c.id)} className="flex h-8 w-8 items-center justify-center rounded-full bg-chili-50 text-chili">
                <FiTrash2 size={13} />
              </button>
            </div>
          </div>
        ))}
      </div>

      <ConfirmDialog open={!!deleteId} title="Delete this category?" message="Food items in this category will need to be reassigned." confirmLabel="Delete" danger onConfirm={remove} onCancel={() => setDeleteId(null)} />
    </div>
  );
}
