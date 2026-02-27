import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import {
  getSession, setSession, getItems, getAllocations,
  getAvailableQuantity, requestItem,
} from "@/lib/store";

const UserDashboard = () => {
  const navigate = useNavigate();
  const [, setTick] = useState(0);
  const [activeSection, setActiveSection] = useState('items');
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<number | null>(null);
  const [reason, setReason] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [qty, setQty] = useState('');

  const session = getSession();

  useEffect(() => {
    if (!session || session.role !== 'user') navigate('/login');
  }, []);

  const refresh = () => setTick(t => t + 1);

  if (!session || session.role !== 'user') return null;

  const items = getItems();
  const allocations = getAllocations();
  const myRequests = allocations.filter(a => a.user_id === session.user_id).sort((a, b) => b.allocation_id - a.allocation_id);

  const openModal = (itemId: number) => {
    setSelectedItem(itemId);
    setReason(''); setStartDate(''); setEndDate(''); setQty('');
    setModalOpen(true);
  };

  const handleRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedItem || !session) return;
    try {
      requestItem({
        item_id: selectedItem, user_id: session.user_id,
        reason, start_date: startDate, end_date: endDate,
        quantity_requested: parseInt(qty),
      });
      toast.success('Item request sent to admin!');
      setModalOpen(false);
      refresh();
    } catch (err: any) { toast.error(err.message); }
  };

  const logout = () => { setSession(null); navigate('/'); };

  const selectedItemData = items.find(i => i.item_id === selectedItem);

  return (
    <div className="grid grid-cols-[250px_1fr] min-h-screen">
      <nav className="bg-background/50 backdrop-blur-lg border-r border-primary/20 p-8">
        <h2 className="text-primary text-xl font-semibold mb-2">Student Panel</h2>
        <p className="text-muted-foreground text-sm mb-8">Welcome, {session.name}</p>
        <ul className="space-y-2">
          <li>
            <button onClick={() => setActiveSection('items')}
              className={`w-full text-left px-4 py-3 rounded-md text-sm transition-all ${activeSection === 'items' ? 'bg-primary/20 text-primary' : 'text-foreground hover:bg-primary/10 hover:text-primary'}`}>
              📦 Available Items
            </button>
          </li>
          <li>
            <button onClick={() => setActiveSection('requests')}
              className={`w-full text-left px-4 py-3 rounded-md text-sm transition-all ${activeSection === 'requests' ? 'bg-primary/20 text-primary' : 'text-foreground hover:bg-primary/10 hover:text-primary'}`}>
              📋 My Requests
            </button>
          </li>
          <li>
            <button onClick={logout} className="w-full text-left px-4 py-3 rounded-md text-sm text-foreground hover:bg-primary/10 hover:text-primary transition-all">
              🚪 Logout
            </button>
          </li>
        </ul>
      </nav>

      <main className="p-12 overflow-y-auto">
        {activeSection === 'items' && (
          <section>
            <h1 className="text-primary text-3xl font-bold mb-8">📦 Available ICT Items</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {items.map(item => {
                const avail = getAvailableQuantity(item.item_id);
                return (
                  <div key={item.item_id} className="glass-panel p-6 rounded-xl transition-all hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(255,215,0,0.3)] hover:border-primary">
                    <div className="mb-4">
                      <h3 className="text-primary text-xl font-semibold mb-1">{item.name}</h3>
                      <span className="text-muted-foreground text-sm italic">{item.brand}</span>
                    </div>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-4">{item.description}</p>
                    <div className="flex justify-between mb-4">
                      <span className="text-primary text-lg font-semibold">${item.price}</span>
                      <span className="text-muted-foreground text-xs">Purchased: {item.purchase_date}</span>
                    </div>
                    <div className="flex justify-between mb-4 text-sm">
                      <span className="text-muted-foreground">Total: {item.quantity} | Available: {avail}</span>
                      <span className={item.status === 'Working' ? 'badge-approved' : item.status === 'Needs Repair' ? 'badge-pending' : 'badge-rejected'}>
                        {item.status}
                      </span>
                    </div>
                    <button onClick={() => openModal(item.item_id)} className="btn-gold w-full text-sm">Request Item</button>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {activeSection === 'requests' && (
          <section>
            <h1 className="text-primary text-3xl font-bold mb-8">📋 My Item Requests</h1>
            <div className="table-container">
              {myRequests.length > 0 ? (
                <table className="data-table">
                  <thead><tr><th>ID</th><th>Item</th><th>Qty</th><th>Reason</th><th>Request Date</th><th>Start</th><th>End</th><th>Return</th><th>Status</th></tr></thead>
                  <tbody>
                    {myRequests.map(req => {
                      const item = items.find(i => i.item_id === req.item_id);
                      return (
                        <tr key={req.allocation_id}>
                          <td>{req.allocation_id}</td>
                          <td>{item?.name} - {item?.brand}</td>
                          <td className="font-bold text-foreground">{req.quantity_requested}</td>
                          <td className="max-w-[200px] truncate">{req.reason}</td>
                          <td>{req.request_date}</td>
                          <td>{req.start_date || 'N/A'}</td>
                          <td>{req.end_date || 'N/A'}</td>
                          <td>{req.return_date || 'Not Returned'}</td>
                          <td>
                            <span className={req.status === 'Pending' ? 'badge-pending' : req.status === 'Approved' ? 'badge-approved' : 'badge-rejected'}>
                              {req.status}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              ) : <p className="text-muted-foreground text-center py-8 italic">You haven't requested any items yet.</p>}
            </div>
          </section>
        )}
      </main>

      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-background/80 flex items-center justify-center" onClick={() => setModalOpen(false)}>
          <div className="glass-panel p-8 rounded-xl w-full max-w-md border border-primary/30" onClick={e => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-primary text-xl font-bold">Request Item</h2>
              <button onClick={() => setModalOpen(false)} className="text-muted-foreground hover:text-primary text-2xl">&times;</button>
            </div>
            <p className="text-muted-foreground mb-1">Requesting: {selectedItemData?.name} - {selectedItemData?.brand}</p>
            <p className="text-success font-bold text-sm mb-6">Available Quantity: {selectedItem ? getAvailableQuantity(selectedItem) : 0}</p>
            <form onSubmit={handleRequest} className="space-y-4">
              <div>
                <label className="form-label">Quantity Requested *</label>
                <input type="number" value={qty} onChange={e => setQty(e.target.value)} min="1" required className="form-input" />
              </div>
              <div>
                <label className="form-label">Reason *</label>
                <textarea value={reason} onChange={e => setReason(e.target.value)} placeholder="Why do you need this item..." required className="form-input min-h-[80px]" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="form-label">Start Date *</label>
                  <input type="date" value={startDate} onChange={e => setStartDate(e.target.value)} required className="form-input" />
                </div>
                <div>
                  <label className="form-label">End Date *</label>
                  <input type="date" value={endDate} onChange={e => setEndDate(e.target.value)} required className="form-input" />
                </div>
              </div>
              <button type="submit" className="btn-gold w-full">Submit Request</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserDashboard;
