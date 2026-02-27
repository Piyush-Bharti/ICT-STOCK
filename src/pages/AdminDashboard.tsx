import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import {
  getSession, setSession, getItems, getSuppliers, getUsers,
  getAllocations, addSupplier, addItem, updateItemStatus,
  updateItemQuantity, deleteItem, deleteUser, approveRequest,
  rejectRequest, markReturned, getAvailableQuantity,
  type Item,
} from "@/lib/store";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [, setTick] = useState(0);
  const [activeSection, setActiveSection] = useState('notifications');
  const [sName, setSName] = useState('');
  const [sEmail, setSEmail] = useState('');
  const [sContact, setSContact] = useState('');
  const [sAddress, setSAddress] = useState('');
  const [iName, setIName] = useState('');
  const [iBrand, setIBrand] = useState('');
  const [iDesc, setIDesc] = useState('');
  const [iDate, setIDate] = useState('');
  const [iPrice, setIPrice] = useState('');
  const [iQty, setIQty] = useState('');
  const [iStatus, setIStatus] = useState<Item['status']>('Working');
  const [iSupplier, setISupplier] = useState('');

  const session = getSession();

  useEffect(() => {
    if (!session || session.role !== 'admin') navigate('/login');
  }, []);

  const refresh = () => setTick(t => t + 1);

  if (!session || session.role !== 'admin') return null;

  const items = getItems();
  const suppliers = getSuppliers();
  const users = getUsers();
  const allocations = getAllocations();
  const pendingRequests = allocations.filter(a => a.status === 'Pending');
  const approvedAllocations = allocations.filter(a => a.status === 'Approved');

  const handleAddSupplier = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      addSupplier({ name: sName, email: sEmail, contact_no: sContact, address: sAddress });
      toast.success('Supplier added!');
      setSName(''); setSEmail(''); setSContact(''); setSAddress('');
      refresh();
    } catch (err: any) { toast.error(err.message); }
  };

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    addItem({
      name: iName, brand: iBrand, description: iDesc, purchase_date: iDate,
      price: parseFloat(iPrice), supplier_id: parseInt(iSupplier), quantity: parseInt(iQty), status: iStatus,
    });
    toast.success('Item added!');
    setIName(''); setIBrand(''); setIDesc(''); setIDate(''); setIPrice(''); setIQty(''); setISupplier('');
    refresh();
  };

  const logout = () => { setSession(null); navigate('/'); };

  const menuItems = [
    { id: 'notifications', label: '📢 Notifications' },
    { id: 'students', label: '👥 Students' },
    { id: 'allocations', label: '✅ Allocations' },
    { id: 'suppliers', label: '🏢 Suppliers' },
    { id: 'items', label: '📦 Items' },
  ];

  return (
    <div className="grid grid-cols-[250px_1fr] min-h-screen">
      <nav className="bg-background/50 backdrop-blur-lg border-r border-primary/20 p-8">
        <h2 className="text-primary text-xl font-semibold mb-2">Admin Panel</h2>
        <p className="text-muted-foreground text-sm mb-8">Welcome, {session.name}</p>
        {pendingRequests.length > 0 && (
          <div className="bg-destructive/20 border border-destructive/50 rounded-md p-3 mb-4 text-center">
            <span className="bg-destructive text-destructive-foreground px-2 py-0.5 rounded-full text-xs mr-2">{pendingRequests.length}</span>
            <span className="text-destructive text-sm font-semibold">Pending Requests</span>
          </div>
        )}
        <ul className="space-y-2">
          {menuItems.map(m => (
            <li key={m.id}>
              <button onClick={() => setActiveSection(m.id)}
                className={`w-full text-left px-4 py-3 rounded-md text-sm transition-all ${activeSection === m.id ? 'bg-primary/20 text-primary' : 'text-foreground hover:bg-primary/10 hover:text-primary'}`}>
                {m.label}
              </button>
            </li>
          ))}
          <li>
            <button onClick={logout} className="w-full text-left px-4 py-3 rounded-md text-sm text-foreground hover:bg-primary/10 hover:text-primary transition-all">
              🚪 Logout
            </button>
          </li>
        </ul>
      </nav>

      <main className="p-12 overflow-y-auto">
        <div className="grid grid-cols-4 gap-6 mb-12">
          {[
            { val: users.length, label: 'Total Students' },
            { val: pendingRequests.length, label: 'Pending Requests' },
            { val: items.length, label: 'Total Items' },
            { val: suppliers.length, label: 'Total Suppliers' },
          ].map((s, i) => (
            <div key={i} className="stat-card">
              <h3 className="text-primary text-4xl font-bold mb-1">{s.val}</h3>
              <p className="text-muted-foreground text-sm">{s.label}</p>
            </div>
          ))}
        </div>

        {activeSection === 'notifications' && (
          <section>
            <h1 className="text-primary text-3xl font-bold mb-8">📢 Item Requests (Notifications)</h1>
            <div className="table-container">
              {pendingRequests.length > 0 ? (
                <table className="data-table">
                  <thead><tr>
                    <th>ID</th><th>Student</th><th>Item</th><th>Qty</th><th>Available</th><th>Reason</th><th>Dates</th><th>Action</th>
                  </tr></thead>
                  <tbody>
                    {pendingRequests.map(req => {
                      const user = users.find(u => u.user_id === req.user_id);
                      const item = items.find(i => i.item_id === req.item_id);
                      const avail = getAvailableQuantity(req.item_id);
                      return (
                        <tr key={req.allocation_id}>
                          <td>{req.allocation_id}</td>
                          <td className="font-semibold text-foreground">{user?.name}<br/><span className="text-xs text-muted-foreground">{user?.dept}</span></td>
                          <td>{item?.name} - {item?.brand}</td>
                          <td className="font-bold text-foreground">{req.quantity_requested}</td>
                          <td><span className={avail >= req.quantity_requested ? 'badge-approved' : 'badge-rejected'}>{avail}</span></td>
                          <td className="max-w-[200px] truncate">{req.reason}</td>
                          <td className="text-xs">{req.start_date} → {req.end_date}</td>
                          <td className="space-x-1">
                            <button onClick={() => { try { approveRequest(req.allocation_id); toast.success('Approved!'); refresh(); } catch(e:any) { toast.error(e.message); }}}
                              disabled={avail < req.quantity_requested} className="btn-approve disabled:opacity-50">Approve</button>
                            <button onClick={() => { rejectRequest(req.allocation_id); toast.success('Rejected!'); refresh(); }} className="btn-reject">Reject</button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              ) : <p className="text-muted-foreground text-center py-8 italic">No pending requests at the moment.</p>}
            </div>
          </section>
        )}

        {activeSection === 'students' && (
          <section>
            <h1 className="text-primary text-3xl font-bold mb-8">👥 Registered Students</h1>
            <div className="table-container">
              <table className="data-table">
                <thead><tr><th>ID</th><th>Name</th><th>Email</th><th>Phone</th><th>Department</th><th>Role</th><th>Action</th></tr></thead>
                <tbody>
                  {users.map(u => (
                    <tr key={u.user_id}>
                      <td>{u.user_id}</td><td>{u.name}</td><td>{u.email}</td><td>{u.phone}</td><td>{u.dept}</td>
                      <td><span className="badge-role">{u.role}</span></td>
                      <td><button onClick={() => { if(confirm('Delete this user?')) { deleteUser(u.user_id); toast.success('Deleted!'); refresh(); }}} className="btn-reject">Delete</button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {activeSection === 'allocations' && (
          <section>
            <h1 className="text-primary text-3xl font-bold mb-8">✅ Approved Allocations</h1>
            <div className="table-container">
              <table className="data-table">
                <thead><tr><th>ID</th><th>Student</th><th>Item</th><th>Qty</th><th>Start</th><th>End</th><th>Return</th><th>Action</th></tr></thead>
                <tbody>
                  {approvedAllocations.map(a => {
                    const user = users.find(u => u.user_id === a.user_id);
                    const item = items.find(i => i.item_id === a.item_id);
                    return (
                      <tr key={a.allocation_id}>
                        <td>{a.allocation_id}</td><td>{user?.name}</td><td>{item?.name} - {item?.brand}</td>
                        <td className="font-bold text-foreground">{a.quantity_requested}</td>
                        <td>{a.start_date}</td><td>{a.end_date}</td>
                        <td>{a.return_date ? <span className="badge-approved">{a.return_date}</span> : <span className="badge-pending">Not Returned</span>}</td>
                        <td>{!a.return_date ? <button onClick={() => { markReturned(a.allocation_id); toast.success('Marked returned!'); refresh(); }} className="btn-approve">Mark Returned</button> : <span className="text-success text-sm">✓ Returned</span>}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {activeSection === 'suppliers' && (
          <section>
            <h1 className="text-primary text-3xl font-bold mb-8">🏢 Supplier Management</h1>
            <div className="glass-panel p-8 rounded-xl mb-8">
              <h3 className="text-primary text-lg font-semibold mb-4">Add New Supplier</h3>
              <form onSubmit={handleAddSupplier} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <input value={sName} onChange={e => setSName(e.target.value)} placeholder="Supplier Name" required className="form-input" />
                  <input value={sEmail} onChange={e => setSEmail(e.target.value)} placeholder="Email" type="email" required className="form-input" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <input value={sContact} onChange={e => setSContact(e.target.value)} placeholder="Contact Number" required className="form-input" />
                  <input value={sAddress} onChange={e => setSAddress(e.target.value)} placeholder="Address" required className="form-input" />
                </div>
                <button type="submit" className="btn-gold">Add Supplier</button>
              </form>
            </div>
            <div className="table-container">
              <h3 className="text-primary text-lg font-semibold mb-4">Existing Suppliers</h3>
              <table className="data-table">
                <thead><tr><th>ID</th><th>Name</th><th>Email</th><th>Contact</th><th>Address</th></tr></thead>
                <tbody>
                  {suppliers.map(s => (
                    <tr key={s.supplier_id}><td>{s.supplier_id}</td><td>{s.name}</td><td>{s.email}</td><td>{s.contact_no}</td><td>{s.address}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {activeSection === 'items' && (
          <section>
            <h1 className="text-primary text-3xl font-bold mb-8">📦 Item Management</h1>
            <div className="glass-panel p-8 rounded-xl mb-8">
              <h3 className="text-primary text-lg font-semibold mb-4">Add New Item</h3>
              <form onSubmit={handleAddItem} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <input value={iName} onChange={e => setIName(e.target.value)} placeholder="Item Name" required className="form-input" />
                  <input value={iBrand} onChange={e => setIBrand(e.target.value)} placeholder="Brand" required className="form-input" />
                </div>
                <textarea value={iDesc} onChange={e => setIDesc(e.target.value)} placeholder="Description" required className="form-input min-h-[80px] resize-y" />
                <div className="grid grid-cols-2 gap-4">
                  <input type="date" value={iDate} onChange={e => setIDate(e.target.value)} required className="form-input" />
                  <input type="number" value={iPrice} onChange={e => setIPrice(e.target.value)} placeholder="Price" step="0.01" required className="form-input" />
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <input type="number" value={iQty} onChange={e => setIQty(e.target.value)} placeholder="Quantity" min="1" required className="form-input" />
                  <select value={iStatus} onChange={e => setIStatus(e.target.value as Item['status'])} required className="form-input">
                    <option value="Working">Working</option>
                    <option value="Needs Repair">Needs Repair</option>
                    <option value="Damaged">Damaged</option>
                  </select>
                  <select value={iSupplier} onChange={e => setISupplier(e.target.value)} required className="form-input">
                    <option value="">Select Supplier</option>
                    {suppliers.map(s => <option key={s.supplier_id} value={s.supplier_id}>{s.name}</option>)}
                  </select>
                </div>
                <button type="submit" className="btn-gold">Add Item</button>
              </form>
            </div>
            <div className="table-container">
              <h3 className="text-primary text-lg font-semibold mb-4">Existing Items</h3>
              <table className="data-table">
                <thead><tr><th>ID</th><th>Name</th><th>Brand</th><th>Price</th><th>Qty</th><th>Allocated</th><th>Available</th><th>Status</th><th>Action</th></tr></thead>
                <tbody>
                  {items.map(item => {
                    const avail = getAvailableQuantity(item.item_id);
                    const allocated = item.quantity - avail;
                    return (
                      <tr key={item.item_id}>
                        <td>{item.item_id}</td><td>{item.name}</td><td>{item.brand}</td><td>${item.price}</td>
                        <td>
                          <input type="number" defaultValue={item.quantity} min={0} className="form-input w-16 py-1 px-2 text-center"
                            onBlur={e => { updateItemQuantity(item.item_id, parseInt(e.target.value)); refresh(); }} />
                        </td>
                        <td className="text-warning font-bold">{allocated}</td>
                        <td><span className={avail > 0 ? 'text-success font-bold' : 'text-destructive font-bold'}>{avail}</span></td>
                        <td>
                          <select defaultValue={item.status} className="form-input py-1 px-2 text-xs"
                            onChange={e => { updateItemStatus(item.item_id, e.target.value as Item['status']); refresh(); }}>
                            <option value="Working">Working</option>
                            <option value="Needs Repair">Needs Repair</option>
                            <option value="Damaged">Damaged</option>
                          </select>
                        </td>
                        <td><button onClick={() => { if(confirm('Delete this item?')) { deleteItem(item.item_id); toast.success('Deleted!'); refresh(); }}} className="btn-reject">Delete</button></td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>
        )}
      </main>
    </div>
  );
};

export default AdminDashboard;
