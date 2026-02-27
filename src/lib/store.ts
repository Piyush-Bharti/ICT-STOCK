// Types
export interface Admin {
  admin_id: number;
  name: string;
  email: string;
  phone: string;
  password: string;
  designation: string;
}

export interface User {
  user_id: number;
  name: string;
  email: string;
  phone: string;
  dept: string;
  password: string;
  role: string;
  is_approved: boolean;
}

export interface Supplier {
  supplier_id: number;
  name: string;
  email: string;
  contact_no: string;
  address: string;
}

export interface Item {
  item_id: number;
  name: string;
  brand: string;
  description: string;
  purchase_date: string;
  price: number;
  supplier_id: number | null;
  quantity: number;
  status: 'Working' | 'Needs Repair' | 'Damaged';
}

export interface Allocation {
  allocation_id: number;
  item_id: number;
  user_id: number;
  status: 'Pending' | 'Approved' | 'Rejected';
  request_date: string;
  reason: string;
  start_date: string;
  end_date: string;
  return_date: string | null;
  quantity_requested: number;
}

export interface Session {
  user_id: number;
  role: 'admin' | 'user';
  name: string;
}

// Default data from SQL inserts
const DEFAULT_ADMINS: Admin[] = [
  { admin_id: 1, name: 'System Admin', email: 'admin@ict.com', phone: '1234567890', designation: 'IT Manager', password: 'admin123' },
];

const DEFAULT_USERS: User[] = [
  { user_id: 1, name: 'John Doe', email: 'john@student.com', phone: '1111111111', dept: 'Computer Science', password: 'password', role: 'user', is_approved: true },
  { user_id: 2, name: 'Jane Smith', email: 'jane@student.com', phone: '2222222222', dept: 'Information Technology', password: 'password', role: 'user', is_approved: true },
  { user_id: 3, name: 'Mike Johnson', email: 'mike@student.com', phone: '3333333333', dept: 'Electronics', password: 'password', role: 'user', is_approved: true },
];

const DEFAULT_SUPPLIERS: Supplier[] = [
  { supplier_id: 1, name: 'TechWorld Supplies', email: 'contact@techworld.com', contact_no: '9876543210', address: '123 Tech Street, Silicon Valley' },
  { supplier_id: 2, name: 'Digital Equipment Co.', email: 'sales@digitaleq.com', contact_no: '9876543211', address: '456 Innovation Drive, Tech City' },
  { supplier_id: 3, name: 'Hardware Hub', email: 'info@hardwarehub.com', contact_no: '9876543212', address: '789 Component Lane, Electronics Park' },
];

const DEFAULT_ITEMS: Item[] = [
  { item_id: 1, name: 'Laptop', brand: 'Dell', description: 'Dell Latitude 5420 - 16GB RAM, 512GB SSD', purchase_date: '2024-01-15', price: 899.99, supplier_id: 1, quantity: 10, status: 'Working' },
  { item_id: 2, name: 'Desktop Computer', brand: 'HP', description: 'HP ProDesk 600 G6 - Intel i7, 16GB RAM', purchase_date: '2024-01-20', price: 749.99, supplier_id: 1, quantity: 8, status: 'Working' },
  { item_id: 3, name: 'Network Router', brand: 'Cisco', description: 'Cisco RV340 Dual WAN Gigabit VPN Router', purchase_date: '2024-02-01', price: 299.99, supplier_id: 2, quantity: 5, status: 'Working' },
  { item_id: 4, name: 'Projector', brand: 'Epson', description: 'Epson PowerLite 1781W WXGA 3LCD Projector', purchase_date: '2024-02-10', price: 549.99, supplier_id: 3, quantity: 4, status: 'Working' },
  { item_id: 5, name: 'Webcam', brand: 'Logitech', description: 'Logitech C920 HD Pro Webcam', purchase_date: '2024-02-15', price: 79.99, supplier_id: 2, quantity: 15, status: 'Working' },
  { item_id: 6, name: 'External Hard Drive', brand: 'Seagate', description: 'Seagate 2TB USB 3.0 External HDD', purchase_date: '2024-02-20', price: 69.99, supplier_id: 3, quantity: 20, status: 'Working' },
  { item_id: 7, name: 'Wireless Mouse', brand: 'Logitech', description: 'Logitech MX Master 3 Wireless Mouse', purchase_date: '2024-02-25', price: 99.99, supplier_id: 2, quantity: 25, status: 'Working' },
  { item_id: 8, name: 'Keyboard', brand: 'Microsoft', description: 'Microsoft Ergonomic Keyboard', purchase_date: '2024-03-01', price: 49.99, supplier_id: 1, quantity: 30, status: 'Working' },
];

const DEFAULT_ALLOCATIONS: Allocation[] = [];

// LocalStorage helpers
function getOrInit<T>(key: string, defaults: T): T {
  const stored = localStorage.getItem(key);
  if (stored) return JSON.parse(stored);
  localStorage.setItem(key, JSON.stringify(defaults));
  return defaults;
}

function save<T>(key: string, data: T) {
  localStorage.setItem(key, JSON.stringify(data));
}

// Store functions
export function getAdmins(): Admin[] { return getOrInit('ict_admins', DEFAULT_ADMINS); }
export function getUsers(): User[] { return getOrInit('ict_users', DEFAULT_USERS); }
export function getSuppliers(): Supplier[] { return getOrInit('ict_suppliers', DEFAULT_SUPPLIERS); }
export function getItems(): Item[] { return getOrInit('ict_items', DEFAULT_ITEMS); }
export function getAllocations(): Allocation[] { return getOrInit('ict_allocations', DEFAULT_ALLOCATIONS); }

export function getSession(): Session | null {
  const s = localStorage.getItem('ict_session');
  return s ? JSON.parse(s) : null;
}

export function setSession(session: Session | null) {
  if (session) localStorage.setItem('ict_session', JSON.stringify(session));
  else localStorage.removeItem('ict_session');
}

export function login(email: string, password: string, role: 'admin' | 'user'): Session | null {
  if (role === 'admin') {
    const admin = getAdmins().find(a => a.email === email && a.password === password);
    if (admin) {
      const s: Session = { user_id: admin.admin_id, role: 'admin', name: admin.name };
      setSession(s);
      return s;
    }
  } else {
    const user = getUsers().find(u => u.email === email && u.password === password);
    if (user) {
      const s: Session = { user_id: user.user_id, role: 'user', name: user.name };
      setSession(s);
      return s;
    }
  }
  return null;
}

export function registerUser(data: { name: string; email: string; phone: string; dept: string; password: string }) {
  const users = getUsers();
  if (users.find(u => u.email === data.email)) throw new Error('Email already exists!');
  const newUser: User = {
    user_id: users.length ? Math.max(...users.map(u => u.user_id)) + 1 : 1,
    name: data.name, email: data.email, phone: data.phone, dept: data.dept,
    password: data.password, role: 'user', is_approved: true,
  };
  users.push(newUser);
  save('ict_users', users);
}

export function registerAdmin(data: { name: string; email: string; phone: string; designation: string; password: string }) {
  const admins = getAdmins();
  if (admins.find(a => a.email === data.email)) throw new Error('Email already exists!');
  const newAdmin: Admin = {
    admin_id: admins.length ? Math.max(...admins.map(a => a.admin_id)) + 1 : 1,
    name: data.name, email: data.email, phone: data.phone,
    designation: data.designation, password: data.password,
  };
  admins.push(newAdmin);
  save('ict_admins', admins);
}

export function addSupplier(data: Omit<Supplier, 'supplier_id'>) {
  const suppliers = getSuppliers();
  const newSupplier: Supplier = {
    supplier_id: suppliers.length ? Math.max(...suppliers.map(s => s.supplier_id)) + 1 : 1,
    ...data,
  };
  suppliers.push(newSupplier);
  save('ict_suppliers', suppliers);
}

export function addItem(data: Omit<Item, 'item_id'>) {
  const items = getItems();
  const newItem: Item = {
    item_id: items.length ? Math.max(...items.map(i => i.item_id)) + 1 : 1,
    ...data,
  };
  items.push(newItem);
  save('ict_items', items);
}

export function updateItemStatus(itemId: number, status: Item['status']) {
  const items = getItems();
  const item = items.find(i => i.item_id === itemId);
  if (item) { item.status = status; save('ict_items', items); }
}

export function updateItemQuantity(itemId: number, quantity: number) {
  const items = getItems();
  const item = items.find(i => i.item_id === itemId);
  if (item) { item.quantity = quantity; save('ict_items', items); }
}

export function deleteItem(itemId: number) {
  save('ict_items', getItems().filter(i => i.item_id !== itemId));
}

export function deleteUser(userId: number) {
  save('ict_users', getUsers().filter(u => u.user_id !== userId));
}

export function getAvailableQuantity(itemId: number): number {
  const item = getItems().find(i => i.item_id === itemId);
  if (!item) return 0;
  const allocated = getAllocations()
    .filter(a => a.item_id === itemId && a.status === 'Approved' && !a.return_date)
    .reduce((sum, a) => sum + a.quantity_requested, 0);
  return item.quantity - allocated;
}

export function requestItem(data: { item_id: number; user_id: number; reason: string; start_date: string; end_date: string; quantity_requested: number }) {
  const allocations = getAllocations();
  const available = getAvailableQuantity(data.item_id);
  if (data.quantity_requested > available) throw new Error(`Only ${available} items available!`);
  const newAlloc: Allocation = {
    allocation_id: allocations.length ? Math.max(...allocations.map(a => a.allocation_id)) + 1 : 1,
    item_id: data.item_id, user_id: data.user_id,
    status: 'Pending', request_date: new Date().toISOString().split('T')[0],
    reason: data.reason, start_date: data.start_date, end_date: data.end_date,
    return_date: null, quantity_requested: data.quantity_requested,
  };
  allocations.push(newAlloc);
  save('ict_allocations', allocations);
}

export function approveRequest(allocationId: number) {
  const allocations = getAllocations();
  const alloc = allocations.find(a => a.allocation_id === allocationId);
  if (alloc) {
    const available = getAvailableQuantity(alloc.item_id);
    if (alloc.quantity_requested > available) throw new Error(`Only ${available} available!`);
    alloc.status = 'Approved';
    save('ict_allocations', allocations);
  }
}

export function rejectRequest(allocationId: number) {
  const allocations = getAllocations();
  const alloc = allocations.find(a => a.allocation_id === allocationId);
  if (alloc) { alloc.status = 'Rejected'; save('ict_allocations', allocations); }
}

export function markReturned(allocationId: number) {
  const allocations = getAllocations();
  const alloc = allocations.find(a => a.allocation_id === allocationId);
  if (alloc) { alloc.return_date = new Date().toISOString().split('T')[0]; save('ict_allocations', allocations); }
}
