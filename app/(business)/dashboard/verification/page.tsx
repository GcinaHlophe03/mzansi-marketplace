"use client";
import { useEffect, useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { getBusinesses } from '@/services/businessService';
import { uploadVerificationDocument } from '@/services/verificationService';

export default function DashboardVerificationPage() {
  const { user } = useAuth();
  const [myBusiness, setMyBusiness] = useState<any>(null);
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [status, setStatus] = useState('Unverified'); // Unverified, Pending, Verified
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      if (!user?.token) return;
      try {
        const allBiz = await getBusinesses().catch(() => []);
        const mine = allBiz.find((b: any) => b.ownerId === user.userId);
        if (mine) {
          setMyBusiness(mine);
          setStatus(mine.verificationStatus || 'Unverified');
        }
      } catch (err) {
        console.error("Failed to load business", err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [user]);

  async function handleUpload(e: React.FormEvent) {
    e.preventDefault();
    if (!file || !myBusiness || !user?.token) return;
    setUploading(true);
    
    try {
      // In a real app, upload file to cloud storage and get URL
      const mockUrl = `https://storage.mzansimarketplace.com/docs/${file.name}`;
      await uploadVerificationDocument(myBusiness.id, mockUrl, user.token);
      setStatus('Pending');
      alert('Document uploaded successfully. It is now pending admin review.');
    } catch (err) {
      console.error("Failed to upload document", err);
      alert("Failed to upload document");
    } finally {
      setUploading(false);
    }
  }

  if (loading) {
    return <div className="p-10 text-center">Loading verification status...</div>;
  }

  return (
    <div className="p-6 md:p-10 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold text-stone-900 mb-2">Business Verification</h1>
      <p className="text-stone-500 mb-8">Upload your CIPC registration to get the verified badge.</p>
      
      {status === 'Verified' ? (
        <div className="card bg-green-50 border-green-200 text-center py-12">
          <div className="text-5xl mb-4">✅</div>
          <h2 className="text-xl font-bold text-green-800 mb-2">Your Business is Verified</h2>
          <p className="text-green-700">Customers can see the verified badge on your profile.</p>
        </div>
      ) : status === 'Pending' ? (
        <div className="card bg-stone-50 border-stone-200 text-center py-12">
          <div className="text-5xl mb-4">⏳</div>
          <h2 className="text-xl font-bold text-stone-900 mb-2">Verification Pending</h2>
          <p className="text-stone-500">Your document is currently being reviewed by our admins. This usually takes 1-2 business days.</p>
        </div>
      ) : status === 'Rejected' ? (
        <div className="card bg-red-50 border-red-200 text-center py-12">
          <div className="text-5xl mb-4">❌</div>
          <h2 className="text-xl font-bold text-red-800 mb-2">Verification Rejected</h2>
          <p className="text-red-700 mb-4">Unfortunately, your previous submission was rejected. Please upload a valid document.</p>
          <button onClick={() => setStatus('Unverified')} className="btn btn-outline border-red-200 text-red-700">Try Again</button>
        </div>
      ) : (
        <form onSubmit={handleUpload} className="card bg-white shadow-sm">
          <div className="text-4xl mb-4 text-center">📄</div>
          <h2 className="text-lg font-bold text-stone-900 mb-2 text-center">Upload CIPC Document</h2>
          <p className="text-sm text-stone-500 text-center mb-6">
            Please upload a PDF or Image of your official CIPC registration certificate.
          </p>
          
          <div className="border-2 border-dashed border-stone-300 rounded-xl p-8 text-center hover:border-green-400 transition-colors mb-6 cursor-pointer relative">
            <input type="file" accept=".pdf,image/*" className="absolute inset-0 opacity-0 cursor-pointer" 
              onChange={e => setFile(e.target.files?.[0] || null)} />
            {file ? (
              <p className="font-semibold text-green-700">{file.name}</p>
            ) : (
              <p className="text-stone-500 font-medium">Click to browse or drag and drop here</p>
            )}
          </div>
          
          <button type="submit" disabled={!file || uploading} className="btn btn-primary w-full shadow-sm">
            {uploading ? 'Uploading...' : 'Submit for Review'}
          </button>
        </form>
      )}
    </div>
  );
}
