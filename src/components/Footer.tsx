import { Facebook, Twitter, Instagram, Github, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200 py-12 px-4 sm:px-6 lg:px-8 shrink-0">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">
          © {new Date().getFullYear()} KAHF MART • Dhaka, Bangladesh
        </p>
        <div className="flex gap-8">
          <span className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">CNAME Verified</span>
          <span className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">SSL Secured</span>
          <span className="text-[10px] text-slate-400 uppercase tracking-widest font-bold italic">BDT Pricing Only</span>
        </div>
      </div>
    </footer>
  );
}
