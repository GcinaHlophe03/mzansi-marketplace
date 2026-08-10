"use client";
import { useEffect, useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { getBusinesses } from '@/services/businessService';
import { getEmployees, inviteEmployee, updateEmployeeRole, removeEmployee } from '@/services/employeeService';

export default function EmployeesPage() {
  const { user } = useAuth();
  const [myBusiness, setMyBusiness] = useState<any>(null);
  
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('Staff');
  const [inviting, setInviting] = useState(false);
  const [loading, setLoading] = useState(true);

  const [employees, setEmployees] = useState<any[]>([]);

  useEffect(() => {
    async function load() {
      if (!user?.token) return;
      try {
        const allBiz = await getBusinesses().catch(() => []);
        const mine = allBiz.find((b: any) => b.ownerId === user.userId);
        setMyBusiness(mine || null);

        if (mine) {
          const data = await getEmployees(mine.id, user.token);
          setEmployees(data || []);
        }
      } catch (err) {
        console.error("Failed to load business/employees", err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [user]);

  const tier = myBusiness?.subscriptionTier || 'Basic';
  const isEligible = tier === 'Premium' || tier === 'Intermediate';
  const maxEmployees = tier === 'Premium' ? 20 : tier === 'Intermediate' ? 5 : 0;

  async function handleInvite(e: React.FormEvent) {
    e.preventDefault();
    if (!user?.token || !myBusiness) return;
    if (employees.length >= maxEmployees) {
      alert(`Your ${tier} plan is limited to ${maxEmployees} employees.`);
      return;
    }
    setInviting(true);
    try {
      const res = await inviteEmployee({ businessId: myBusiness.id, email, role }, user.token);
      if (res.employee) {
        // Reload list
        const data = await getEmployees(myBusiness.id, user.token);
        setEmployees(data || []);
      }
      setEmail('');
      alert("Employee invited successfully!");
    } catch (err: any) {
      console.error("Failed to invite employee", err);
      alert(err.message || "Failed to invite employee.");
    } finally {
      setInviting(false);
    }
  }

  async function handleRemove(id: string) {
    if (!user?.token) return;
    if (!confirm("Are you sure you want to revoke access?")) return;
    try {
      await removeEmployee(id, user.token);
      setEmployees(prev => prev.filter(e => e.id !== id));
    } catch (err) {
      console.error("Failed to remove employee", err);
      alert("Failed to remove employee");
    }
  }

  if (loading) {
    return <div className="p-10 text-center">Loading employees...</div>;
  }

  if (!isEligible) {
    return (
      <div className="p-6 md:p-10 max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-stone-900 mb-2">Employees</h1>
        <div className="card bg-white shadow-sm text-center py-16">
          <div className="text-5xl mb-4">👥</div>
          <h2 className="text-xl font-bold text-stone-900 mb-2">Employee Management</h2>
          <p className="text-stone-500 mb-6 max-w-md mx-auto">
            Add team members to help manage bookings. Available on <span className="font-semibold text-green-700">Intermediate (up to 5)</span> and <span className="font-semibold text-amber-700">Premium (up to 20)</span>.
          </p>
          <a href="/dashboard/billing" className="btn btn-primary">Upgrade Plan</a>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 md:p-10 max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-stone-900 mb-2">Employees</h1>
          <p className="text-stone-500">
            Manage your team. You have used <span className="font-bold text-stone-900">{employees.length}</span> of your {maxEmployees} seats.
          </p>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-1">
          <form onSubmit={handleInvite} className="card bg-white shadow-sm">
            <h2 className="text-lg font-bold text-stone-900 mb-4">Invite Member</h2>
            <div className="mb-4">
              <label className="label">Email Address</label>
              <input type="email" required className="input" value={email} onChange={e => setEmail(e.target.value)} />
            </div>
            <div className="mb-6">
              <label className="label">Role</label>
              <select className="input" value={role} onChange={e => setRole(e.target.value)}>
                <option value="Manager">Manager (Full Access)</option>
                <option value="Staff">Staff (View & Reply only)</option>
                <option value="Readonly">Read-only (View only)</option>
              </select>
            </div>
            <button type="submit" disabled={inviting || employees.length >= maxEmployees} className="btn btn-primary w-full shadow-sm">
              {inviting ? 'Sending Invite...' : 'Add Employee'}
            </button>
          </form>
        </div>

        <div className="md:col-span-2">
          <div className="card bg-white shadow-sm p-0 overflow-hidden">
            <table className="table">
              <thead>
                <tr>
                  <th>User</th>
                  <th>Role</th>
                  <th>Permissions</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {employees.map(emp => (
                  <tr key={emp.id}>
                    <td>
                      <p className="font-semibold text-stone-900">{emp.userName}</p>
                      <p className="text-xs text-stone-500">{emp.userEmail}</p>
                    </td>
                    <td><span className={`badge text-xs ${emp.role === 'Manager' ? 'badge-gold' : 'badge-basic'}`}>{emp.role}</span></td>
                    <td>
                      <div className="flex flex-wrap gap-1">
                        {emp.permissions?.map((p: string) => (
                          <span key={p} className="text-[10px] bg-stone-100 px-1.5 py-0.5 rounded text-stone-600 border border-stone-200">
                            {p.replace('_', ' ')}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td>
                      <button onClick={() => handleRemove(emp.id)} className="text-red-500 text-sm font-medium hover:underline">Revoke</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
