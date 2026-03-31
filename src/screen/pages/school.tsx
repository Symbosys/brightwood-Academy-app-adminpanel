import React, { useState } from "react";
import {
  School as SchoolIcon,
  Search,
  Plus,
  MapPin,
  Users,
  UserCheck,
  MoreHorizontal,
  ExternalLink,
  ShieldCheck,
  Building2,
  Filter,
  ArrowRight,
} from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useGetSchools, useOnboardSchool } from "../../hooks/useSchools";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const INITIAL_FORM_STATE = {
  name: "",
  code: "",
  email: "",
  phone: "",
  address: "",
  city: "",
  state: "",
  country: "India",
  pincode: "",
  establishedDate: new Date().toISOString().split("T")[0],
  subscriptionPlan: "BASIC",
};

// --- MOCK DATA --- (Keeping for reference or removal)

const AllSchools: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);
  const [formData, setFormData] = useState(INITIAL_FORM_STATE);

  // Mutations
  const onboardMutation = useOnboardSchool();

  // Fetch schools from backend
  const { data, isLoading, error } = useGetSchools({
    search: searchQuery,
  });

  const schools = data?.schools || [];
  const totalSchools = data?.pagination.total || 0;
  const activeSchools = schools.filter((s) => s.subscriptionStatus === "ACTIVE")
    .length;
  const totalStudents = schools.reduce(
    (acc, s) => acc + (s._count?.students || 0),
    0,
  );

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await onboardMutation.mutateAsync(formData);
      setIsRegisterModalOpen(false);
      setFormData(INITIAL_FORM_STATE);
    } catch (err) {
      console.error("Failed to onboard school:", err);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-1000 pb-12 relative">
      {/* Registration Modal Overlay */}
      {isRegisterModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-slate-950/80 backdrop-blur-md"
            onClick={() => setIsRegisterModalOpen(false)}
          ></div>
          <div className="bg-slate-900 border border-slate-800 w-full max-w-2xl rounded-[3rem] shadow-2xl relative z-10 overflow-hidden animate-in zoom-in-95 duration-300">
            <div className="p-10 max-h-[85vh] overflow-y-auto custom-scrollbar">
              <div className="flex justify-between items-center mb-8 sticky top-0 bg-slate-900 z-10 py-2">
                <div>
                  <h2 className="text-[10px] font-black text-blue-500 uppercase tracking-[0.2em] mb-1 leading-none">
                    Administrative Panel
                  </h2>
                  <h1 className="text-3xl font-black text-white tracking-tight">
                    Institutional Enrollment
                  </h1>
                </div>
                <button
                  onClick={() => setIsRegisterModalOpen(false)}
                  className="p-3 bg-white/5 border border-white/5 rounded-2xl text-slate-500 hover:text-white transition-all hover:bg-white/10"
                >
                  <Plus size={24} className="rotate-45" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">
                      Full Institution Name
                    </label>
                    <input
                      name="name"
                      type="text"
                      required
                      placeholder="e.g. Brightwood Academy"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full px-5 py-3.5 bg-white/5 border border-white/5 rounded-2xl text-slate-200 text-sm font-bold focus:outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-600/10 transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">
                      Unique School Code
                    </label>
                    <input
                      name="code"
                      type="text"
                      required
                      placeholder="e.g. BWIS-NY-01"
                      value={formData.code}
                      onChange={handleInputChange}
                      className="w-full px-5 py-3.5 bg-white/5 border border-white/5 rounded-2xl text-slate-200 text-sm font-bold focus:outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-600/10 transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">
                      Administrative Email
                    </label>
                    <input
                      name="email"
                      type="email"
                      required
                      placeholder="admin@example.edu"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-5 py-3.5 bg-white/5 border border-white/5 rounded-2xl text-slate-200 text-sm font-bold focus:outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-600/10 transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">
                      Contact Phone
                    </label>
                    <input
                      name="phone"
                      type="tel"
                      required
                      placeholder="+1 (555) 000-0000"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-5 py-3.5 bg-white/5 border border-white/5 rounded-2xl text-slate-200 text-sm font-bold focus:outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-600/10 transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">
                    Institutional Address
                  </label>
                  <input
                    name="address"
                    type="text"
                    required
                    placeholder="Enter full physical address"
                    value={formData.address}
                    onChange={handleInputChange}
                    className="w-full px-5 py-3.5 bg-white/5 border border-white/5 rounded-2xl text-slate-200 text-sm font-bold focus:outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-600/10 transition-all"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">
                      City
                    </label>
                    <input
                      name="city"
                      type="text"
                      required
                      placeholder="New York"
                      value={formData.city}
                      onChange={handleInputChange}
                      className="w-full px-5 py-3.5 bg-white/5 border border-white/5 rounded-2xl text-slate-200 text-sm font-bold focus:outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-600/10 transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">
                      State
                    </label>
                    <input
                      name="state"
                      type="text"
                      required
                      placeholder="NY"
                      value={formData.state}
                      onChange={handleInputChange}
                      className="w-full px-5 py-3.5 bg-white/5 border border-white/5 rounded-2xl text-slate-200 text-sm font-bold focus:outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-600/10 transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">
                      Pincode
                    </label>
                    <input
                      name="pincode"
                      type="text"
                      required
                      placeholder="10001"
                      value={formData.pincode}
                      onChange={handleInputChange}
                      className="w-full px-5 py-3.5 bg-white/5 border border-white/5 rounded-2xl text-slate-200 text-sm font-bold focus:outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-600/10 transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">
                      Established Date
                    </label>
                    <input
                      name="establishedDate"
                      type="date"
                      required
                      value={formData.establishedDate}
                      onChange={handleInputChange}
                      className="w-full px-5 py-3.5 bg-white/5 border border-white/5 rounded-2xl text-slate-200 text-sm font-bold focus:outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-600/10 transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">
                      Licensing Plan
                    </label>
                    <select
                      name="subscriptionPlan"
                      value={formData.subscriptionPlan}
                      onChange={handleInputChange}
                      className="w-full px-5 py-3.5 bg-white/5 border border-white/5 rounded-2xl text-slate-200 text-sm font-bold focus:outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-600/10 transition-all h-[54px] appearance-none cursor-pointer"
                    >
                      <option className="bg-slate-900" value="BASIC">
                        BASIC
                      </option>
                      <option className="bg-slate-900" value="STANDARD">
                        STANDARD
                      </option>
                      <option className="bg-slate-900" value="PREMIUM">
                        PREMIUM
                      </option>
                      <option className="bg-slate-900" value="ENTERPRISE">
                        ENTERPRISE
                      </option>
                    </select>
                  </div>
                </div>

                <div className="pt-6">
                  <button
                    type="submit"
                    disabled={onboardMutation.isPending}
                    className="w-full py-5 bg-blue-600 text-white rounded-[1.5rem] font-black text-base shadow-xl shadow-blue-600/20 hover:bg-blue-500 hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
                  >
                    {onboardMutation.isPending ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        Processing...
                      </>
                    ) : (
                      "Register Institutional Unit"
                    )}
                  </button>
                  {onboardMutation.isError && (
                    <p className="text-center text-rose-500 text-[10px] font-bold mt-4 uppercase tracking-widest">
                      Registration Failed:{" "}
                      {(onboardMutation.error as any).response?.data?.message ||
                        onboardMutation.error.message}
                    </p>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 pb-6 border-b border-slate-800/40">
        <div>
          <h2 className="text-sm font-bold text-blue-500 uppercase tracking-[0.2em] mb-1">
            Global Directory
          </h2>
          <h1 className="text-4xl font-black text-white tracking-tight">
            Institutional Registry
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-80">
            <Search
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
              size={18}
            />
            <input
              type="text"
              placeholder="Filter institutions by identity..."
              className="w-full pl-12 pr-4 py-3 bg-slate-900/40 border border-slate-800 rounded-2xl text-slate-200 text-sm font-medium focus:outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-600/10 transition-all"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <button className="p-3 rounded-2xl border border-slate-800 bg-slate-900/40 text-slate-400 hover:text-white transition-all">
            <Filter size={20} />
          </button>
          <button
            onClick={() => setIsRegisterModalOpen(true)}
            className="px-6 py-3 rounded-2xl bg-blue-600 text-white text-sm font-black shadow-lg shadow-blue-600/20 hover:bg-blue-500 transition-all flex items-center gap-2"
          >
            <Plus size={18} /> New Registration
          </button>
        </div>
      </div>

      {/* Grid Stats Preview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-[2rem] bg-slate-900/40 border border-slate-800/60 flex items-center gap-6">
          <div className="w-16 h-16 rounded-[1.5rem] bg-blue-600/10 flex items-center justify-center text-blue-500">
            <Building2 size={32} />
          </div>
          <div>
            <p className="text-2xl font-black text-white">{totalSchools}</p>
            <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">
              Registered Schools
            </p>
          </div>
        </div>
        <div className="p-6 rounded-[2rem] bg-slate-900/40 border border-slate-800/60 flex items-center gap-6">
          <div className="w-16 h-16 rounded-[1.5rem] bg-emerald-600/10 flex items-center justify-center text-emerald-500">
            <ShieldCheck size={32} />
          </div>
          <div>
            <p className="text-2xl font-black text-white">
              {activeSchools}
            </p>
            <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">
              Operational Units
            </p>
          </div>
        </div>
        <div className="p-6 rounded-[2rem] bg-slate-900/40 border border-slate-800/60 flex items-center gap-6">
          <div className="w-16 h-16 rounded-[1.5rem] bg-amber-600/10 flex items-center justify-center text-amber-500">
            <Users size={32} />
          </div>
          <div>
            <p className="text-2xl font-black text-white">{totalStudents.toLocaleString()}</p>
            <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">
              Total Active Students
            </p>
          </div>
        </div>
      </div>

      {/* Main Table Container */}
      <div className="bg-slate-900/40 border border-slate-800/60 rounded-[2.5rem] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-800/60 bg-slate-800/20">
                <th className="px-8 py-6 text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">
                  Institutional Identity
                </th>
                <th className="px-8 py-6 text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">
                  Location & Registry
                </th>
                <th className="px-8 py-6 text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">
                  Scale
                </th>
                <th className="px-8 py-6 text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">
                  Subscription
                </th>
                <th className="px-8 py-6 text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] text-right">
                  Administrative Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/40">
              {isLoading && (
                <tr>
                   <td colSpan={5} className="px-8 py-24 text-center">
                      <div className="flex flex-col items-center gap-4">
                        <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                        <p className="text-slate-500 font-bold uppercase tracking-widest text-[10px]">Synchronizing Matrix...</p>
                      </div>
                   </td>
                </tr>
              )}
              {error && (
                <tr>
                   <td colSpan={5} className="px-8 py-24 text-center">
                      <p className="text-rose-500 font-bold uppercase tracking-widest text-[10px]">Connection Failure: {(error as any).message}</p>
                   </td>
                </tr>
              )}
              {!isLoading && schools.map((school) => (
                <tr
                  key={school.id}
                  className="group hover:bg-white/5 transition-colors duration-300"
                >
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-blue-600/10 flex items-center justify-center text-blue-500 shadow-inner group-hover:bg-blue-600 group-hover:text-white transition-all">
                        <SchoolIcon size={24} />
                      </div>
                      <div>
                        <p className="text-base font-black text-slate-200 group-hover:text-blue-400 transition-colors uppercase tracking-tight">
                          {school.name}
                        </p>
                        <p className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-1.5 mt-0.5">
                          ID: {school.code} • {school.email}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-2 text-slate-300 font-bold text-sm">
                        <MapPin size={14} className="text-blue-500" />
                        {school.city}, {school.state}
                      </div>
                      <span
                        className={cn(
                          "w-fit text-[9px] font-black px-2 py-0.5 rounded-full uppercase tracking-widest border",
                          school.subscriptionStatus === "ACTIVE"
                            ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                            : "bg-rose-500/10 text-rose-400 border-rose-500/20",
                        )}
                      >
                        {school.subscriptionStatus}
                      </span>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex flex-col gap-1.5">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-black text-slate-500 uppercase">
                          Std:
                        </span>
                        <span className="text-sm font-black text-slate-200">
                          {school._count?.students.toLocaleString() || 0}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-black text-slate-500 uppercase">
                          Tch:
                        </span>
                        <span className="text-sm font-black text-slate-200">
                          {school._count?.teachers || 0}
                        </span>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex flex-col">
                      <span className="text-sm font-black text-blue-400 tracking-tight">
                        {school.subscriptionPlan}
                      </span>
                      <span className="text-[10px] font-bold text-slate-500">
                        {school.isActive ? "Operational" : "Deactivated"}
                      </span>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center justify-end gap-3">
                      <button className="px-4 py-2 bg-slate-800 text-slate-300 rounded-xl font-bold text-xs border border-slate-700 hover:bg-slate-700 transition-all flex items-center gap-2 group-hover:bg-blue-600/10 group-hover:border-blue-600/30 group-hover:text-blue-400">
                        Configure Profile
                      </button>
                      <button className="p-2.5 bg-blue-600 text-white rounded-xl shadow-lg shadow-blue-600/20 hover:bg-blue-500 hover:scale-110 active:scale-95 transition-all">
                        <ArrowRight size={18} />
                      </button>
                      <button className="p-2 text-slate-500 hover:text-white transition-colors">
                        <MoreHorizontal size={20} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Empty State */}
      {!isLoading && schools.length === 0 && (
        <div className="py-24 text-center bg-slate-900/20 border border-dashed border-slate-800 rounded-[3rem]">
          <div className="w-20 h-20 bg-slate-800/50 rounded-full flex items-center justify-center mx-auto mb-6">
            <Search size={40} className="text-slate-600" />
          </div>
          <h2 className="text-2xl font-black text-white mb-2 tracking-tight">
            No institutions indexed
          </h2>
          <p className="text-slate-500 font-medium max-w-sm mx-auto leading-relaxed">
            We couldn't find any schools matching your search criteria. Try a
            different identity or register a new unit.
          </p>
        </div>
      )} 
    </div>
  );
};
 
export default AllSchools;
