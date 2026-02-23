
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { X, User, MapPin, Phone, CreditCard, RefreshCw, Copy, Check, ShieldCheck, Globe, Calendar, Mail, Hash, Sparkles, Fingerprint, Zap, Landmark, Info, Smartphone, ClipboardCheck, Shield, CheckCircle2, Loader2, Code, Terminal, Cpu, ChevronDown } from 'lucide-react';

interface FakeAddressGeneratorModalProps {
  onClose: () => void;
}

const ALL_COUNTRIES = [
  { name: "United States", flag: "🇺🇸", code: "US" },
  { name: "United Kingdom", flag: "🇬🇧", code: "GB" },
  { name: "Canada", flag: "🇨🇦", code: "CA" },
  { name: "India", flag: "🇮🇳", code: "IN" },
  { name: "Australia", flag: "🇦🇺", code: "AU" },
  { name: "Germany", flag: "🇩🇪", code: "DE" },
  { name: "France", flag: "🇫🇷", code: "FR" },
  { name: "Japan", flag: "🇯🇵", code: "JP" },
  { name: "Italy", flag: "🇮🇹", code: "IT" },
  { name: "Spain", flag: "🇪🇸", code: "ES" },
  { name: "Brazil", flag: "🇧🇷", code: "BR" },
  { name: "Russia", flag: "🇷🇺", code: "RU" },
  { name: "China", flag: "🇨🇳", code: "CN" }
];

const REGIONAL_ENGINE: Record<string, any> = {
  "United States": {
    male: ["James", "Robert", "John", "Michael", "David", "William", "Richard", "Joseph", "Thomas", "Charles"],
    female: ["Mary", "Patricia", "Jennifer", "Linda", "Elizabeth", "Barbara", "Susan", "Jessica", "Sarah", "Karen"],
    surnames: ["Smith", "Johnson", "Williams", "Brown", "Jones", "Garcia", "Miller", "Davis", "Rodriguez", "Martinez"],
    states: ["California", "New York", "Texas", "Florida", "Illinois", "Pennsylvania", "Ohio", "Georgia", "North Carolina", "Michigan"],
    cities: ["Los Angeles", "New York City", "Houston", "Miami", "Chicago", "Philadelphia", "Columbus", "Atlanta", "Charlotte", "Detroit"],
    streets: ["Maple Avenue", "Oak Street", "Washington Boulevard", "Lakeview Drive", "Parkway Lane", "7th Street", "Cedar Lane"],
    zipFormat: "#####",
    phonePrefix: "+1 (555) ",
    idLabel: "SSN",
    idFormat: "###-##-####"
  },
  "United Kingdom": {
    male: ["Oliver", "George", "Harry", "Noah", "Jack", "Leo", "Arthur", "Oscar", "Charlie", "Jacob"],
    female: ["Olivia", "Amelia", "Isla", "Ava", "Mia", "Ivy", "Lily", "Freya", "Florence", "Willow"],
    surnames: ["Smith", "Jones", "Taylor", "Brown", "Williams", "Wilson", "Johnson", "Davies", "Robinson", "Wright"],
    states: ["Greater London", "West Midlands", "Greater Manchester", "West Yorkshire", "Hampshire", "Kent"],
    cities: ["London", "Birmingham", "Manchester", "Leeds", "Southampton", "Maidstone", "Liverpool", "Glasgow"],
    streets: ["High Street", "Station Road", "London Road", "Church Street", "Park Avenue", "Victoria Road", "Queens Road"],
    zipFormat: "??# #??",
    phonePrefix: "+44 7700 ",
    idLabel: "NI Number",
    idFormat: "?? ###### ?"
  },
  "India": {
    male: ["Aarav", "Vihaan", "Aditya", "Arjun", "Sai", "Ishaan", "Krishna", "Aryan", "Shaurya", "Rohan"],
    female: ["Aadhya", "Diya", "Ananya", "Pari", "Shanaya", "Ira", "Sana", "Zoya", "Anvi", "Prisha"],
    surnames: ["Sharma", "Verma", "Gupta", "Malhotra", "Kapoor", "Khan", "Singh", "Patel", "Reddy", "Kumar"],
    states: ["Maharashtra", "Delhi", "Karnataka", "Telangana", "Gujarat", "Tamil Nadu", "West Bengal", "Rajasthan"],
    cities: ["Mumbai", "New Delhi", "Bangalore", "Hyderabad", "Ahmedabad", "Chennai", "Kolkata", "Jaipur"],
    streets: ["MG Road", "Link Road", "Station Road", "Park Street", "Ring Road", "Civil Lines", "Mall Road"],
    zipFormat: "######",
    phonePrefix: "+91 98",
    idLabel: "Aadhaar Card",
    idFormat: "#### #### ####"
  },
  "Default": {
    male: ["Alex", "Jordan", "Chris", "Taylor", "Casey", "Morgan", "Sam", "Jamie", "Riley", "Quinn"],
    female: ["Sophia", "Emma", "Isabella", "Mia", "Evelyn", "Luna", "Harper", "Aria", "Elena", "Chloe"],
    surnames: ["Smith", "Doe", "Miller", "Wilson", "Anderson", "Taylor", "Thomas", "White", "Harris", "Martin"],
    states: ["Region Alpha", "Province Beta", "State Delta", "District Gamma"],
    cities: ["Central City", "East Port", "West Hub", "North Station"],
    streets: ["Main Avenue", "Second Street", "Central Boulevard", "West Way"],
    zipFormat: "#####",
    phonePrefix: "+00 123 ",
    idLabel: "ID Card",
    idFormat: "########"
  }
};

interface GeneratedData {
  name: string;
  gender: string;
  age: number;
  dob: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  country: string;
  email: string;
  cardType: string;
  cardNumber: string;
  expiry: string;
  cvv: string;
  nationalId: string;
  idLabel: string;
  uuid: string;
}

const FakeAddressGeneratorModal: React.FC<FakeAddressGeneratorModalProps> = ({ onClose }) => {
  const [country, setCountry] = useState("United States");
  const [gender, setGender] = useState<'Male' | 'Female' | 'Random'>('Random');
  const [data, setData] = useState<GeneratedData | null>(null);
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [showJson, setShowJson] = useState(false);

  const formatString = (pattern: string) => {
    return pattern.split('').map(char => {
      if (char === '#') return Math.floor(Math.random() * 10).toString();
      if (char === '?') return String.fromCharCode(65 + Math.floor(Math.random() * 26));
      return char;
    }).join('');
  };

  const generate = useCallback((currentCountry: string, currentGender: string) => {
    setIsGenerating(true);
    const engine = REGIONAL_ENGINE[currentCountry] || REGIONAL_ENGINE["Default"];
    const finalGender = currentGender === 'Random' ? (Math.random() > 0.5 ? 'Male' : 'Female') : currentGender;
    
    const fName = finalGender === 'Male' 
      ? engine.male[Math.floor(Math.random() * engine.male.length)] 
      : engine.female[Math.floor(Math.random() * engine.female.length)];
    const lName = engine.surnames[Math.floor(Math.random() * engine.surnames.length)];
    
    const age = Math.floor(Math.random() * 45) + 18;
    const currentYear = new Date().getFullYear();
    const dob = `${currentYear - age}-${Math.floor(Math.random() * 11 + 1).toString().padStart(2, '0')}-${Math.floor(Math.random() * 28 + 1).toString().padStart(2, '0')}`;
    
    const city = engine.cities[Math.floor(Math.random() * engine.cities.length)];
    const state = engine.states[Math.floor(Math.random() * engine.states.length)];
    const street = engine.streets[Math.floor(Math.random() * engine.streets.length)];
    const houseNum = Math.floor(Math.random() * 999) + 1;
    
    const phone = `${engine.phonePrefix}${Math.floor(Math.random() * 899999 + 100000)}`;
    const zip = formatString(engine.zipFormat);
    const email = `${fName.toLowerCase()}.${lName.toLowerCase()}${Math.floor(Math.random() * 99)}@gmail.com`;
    const nationalId = formatString(engine.idFormat);
    const uuid = crypto.randomUUID();

    setTimeout(() => {
      setData({
        name: `${fName} ${lName}`,
        gender: finalGender,
        age,
        dob,
        phone,
        address: `${houseNum} ${street}`,
        city,
        state,
        zip,
        country: currentCountry,
        email,
        cardType: Math.random() > 0.5 ? "Visa Platinum" : "Mastercard Elite",
        cardNumber: Array.from({length: 4}, () => Math.floor(Math.random() * 8999 + 1000)).join(' '),
        expiry: `${Math.floor(Math.random() * 11 + 1).toString().padStart(2, '0')}/${currentYear + Math.floor(Math.random() * 5) + 1}`,
        cvv: (Math.floor(Math.random() * 899) + 100).toString(),
        nationalId,
        idLabel: engine.idLabel,
        uuid
      });
      setIsGenerating(false);
    }, 400);
  }, []);

  useEffect(() => {
    generate("United States", "Random");
  }, [generate]);

  const handleCountryChange = (val: string) => {
    setCountry(val);
    generate(val, gender);
  };

  const handleGenderChange = (val: 'Male' | 'Female' | 'Random') => {
    setGender(val);
    generate(country, val);
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(id);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const copyAll = () => {
    if (!data) return;
    const text = [
      `Name: ${data.name}`,
      `Gender: ${data.gender}`,
      `DOB: ${data.dob} (${data.age} Yrs)`,
      `Phone: ${data.phone}`,
      `Email: ${data.email}`,
      `Address: ${data.address}`,
      `City/State: ${data.city}, ${data.state}`,
      `Zip: ${data.zip}`,
      `Country: ${data.country}`,
      `${data.idLabel}: ${data.nationalId}`,
      `Card: ${data.cardNumber} | ${data.expiry} | ${data.cvv}`,
      `UUID: ${data.uuid}`
    ].join('\n');
    copyToClipboard(text, 'all');
  };

  const jsonString = useMemo(() => data ? JSON.stringify(data, null, 2) : '', [data]);

  return (
    <div className="fixed inset-0 z-[200] bg-slate-900/60 backdrop-blur-xl flex items-center justify-center p-0 lg:p-6 overflow-hidden">
      <div className="w-full h-full lg:max-w-7xl lg:h-[95vh] bg-white rounded-none lg:rounded-[3rem] shadow-[0_32px_128px_-16px_rgba(0,0,0,0.2)] flex flex-col lg:flex-row overflow-hidden border border-white animate-in zoom-in-95 duration-500">
        
        {/* Sidebar Configuration - High Contrast Clean */}
        <div className="w-full lg:w-[320px] bg-slate-50 border-b lg:border-b-0 lg:border-r border-slate-200 p-6 lg:p-10 flex flex-col shrink-0">
          <div className="flex items-center justify-between mb-10">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-xl shadow-indigo-100">
                <Cpu size={24} className="text-white animate-pulse" />
              </div>
              <div>
                <h2 className="text-slate-900 font-black text-xl tracking-tighter leading-none">Identity <span className="text-indigo-600">Lab</span></h2>
                <p className="text-[10px] text-slate-500 font-bold mt-1.5 uppercase tracking-widest">v2.4 Synthetic Data</p>
              </div>
            </div>
            <button onClick={onClose} className="lg:hidden p-3 bg-white text-slate-400 hover:text-red-600 rounded-xl border border-slate-200">
              <X size={24} strokeWidth={3} />
            </button>
          </div>

          <div className="space-y-10 flex-grow">
            {/* Region Selection */}
            <div className="space-y-3">
              <label className="text-[11px] font-bold text-slate-900 flex items-center gap-2 px-1">
                <Globe className="text-indigo-600" size={14} /> Global Node
              </label>
              <div className="relative group">
                <select 
                  value={country} 
                  onChange={(e) => handleCountryChange(e.target.value)}
                  className="w-full px-5 py-4 bg-white border-2 border-slate-200 rounded-2xl text-[14px] font-bold text-slate-900 outline-none focus:border-indigo-600 appearance-none shadow-sm transition-all cursor-pointer group-hover:border-slate-300"
                >
                  {ALL_COUNTRIES.map(c => <option key={c.name} value={c.name}>{c.flag} &nbsp; {c.name}</option>)}
                </select>
                <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                   <ChevronDown size={18} />
                </div>
              </div>
            </div>

            {/* Persona Settings */}
            <div className="space-y-3">
              <label className="text-[11px] font-bold text-slate-900 flex items-center gap-2 px-1">
                <User className="text-emerald-600" size={14} /> Synthesis Logic
              </label>
              <div className="grid grid-cols-3 gap-2 p-1.5 bg-white rounded-2xl border-2 border-slate-200 shadow-inner">
                {['Male', 'Female', 'Random'].map(g => (
                  <button 
                    key={g}
                    onClick={() => handleGenderChange(g as any)}
                    className={`py-3 rounded-xl text-[11px] font-bold transition-all ${
                      gender === g ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-500 hover:text-indigo-600 hover:bg-slate-50'
                    }`}
                  >{g}</button>
                ))}
              </div>
            </div>

            <div className="p-6 bg-indigo-50/50 rounded-[2rem] border border-indigo-100">
               <div className="flex items-center gap-3 mb-3 text-indigo-600">
                  <Shield size={16} />
                  <span className="text-[10px] font-bold">Privacy Layer Active</span>
               </div>
               <p className="text-[11px] text-slate-600 font-medium leading-relaxed">
                  Ephemeral generation node. No records are stored. Optimized for developers.
               </p>
            </div>
          </div>

          <button 
            onClick={() => generate(country, gender)}
            className="w-full mt-10 py-5 bg-slate-950 text-white rounded-[1.5rem] font-bold text-sm hover:bg-indigo-600 transition-all active:scale-95 flex items-center justify-center gap-4 shadow-2xl"
          >
            <RefreshCw size={20} className={isGenerating ? "animate-spin" : ""} strokeWidth={3} />
            Generate New Entity
          </button>
        </div>

        {/* Main Canvas - High Visibility Layout */}
        <div className="flex-grow flex flex-col bg-white overflow-hidden relative">
          <div className="px-6 lg:px-10 py-5 bg-white border-b border-slate-100 flex justify-between items-center shrink-0 z-20">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_10px_#10b981]"></div>
                <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest">Active Synthesis</span>
              </div>
              <h3 className="text-slate-900 text-2xl font-black tracking-tight">Identity <span className="text-indigo-600">Snapshot</span></h3>
            </div>
            
            <div className="flex items-center gap-2">
              <button 
                onClick={() => setShowJson(!showJson)} 
                className={`p-3.5 rounded-xl border transition-all ${showJson ? 'bg-indigo-600 border-indigo-500 text-white shadow-lg' : 'bg-slate-50 border-slate-200 text-slate-500 hover:text-slate-900 hover:bg-slate-100'}`}
              >
                <Code size={18} strokeWidth={3} />
              </button>
              <button onClick={onClose} className="hidden lg:flex p-3.5 bg-slate-50 text-slate-400 hover:text-red-600 rounded-xl border border-slate-200 transition-all">
                <X size={20} strokeWidth={3} />
              </button>
            </div>
          </div>

          <div className="flex-grow overflow-y-auto p-6 lg:p-10 relative bg-white">
            {data ? (
              <div className={`space-y-8 transition-all duration-500 ${isGenerating ? 'opacity-20 blur-2xl scale-[0.98]' : 'opacity-100 blur-0 scale-100'}`}>
                
                {showJson ? (
                  <div className="bg-slate-900 border-2 border-slate-800 rounded-[2rem] overflow-hidden animate-in fade-in slide-in-from-top-4 duration-500 shadow-2xl">
                    <div className="px-6 py-4 bg-slate-950 border-b border-slate-800 flex justify-between items-center">
                       <div className="flex items-center gap-3">
                          <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                          <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                          <span className="ml-2 text-[10px] font-bold text-slate-500">entity_identity_v2.json</span>
                       </div>
                       <button onClick={() => copyToClipboard(jsonString, 'json')} className="text-[10px] font-bold text-indigo-400 hover:text-white transition-colors flex items-center gap-2">
                          {copiedField === 'json' ? <Check size={14} /> : <Copy size={14} />}
                          {copiedField === 'json' ? 'Copied' : 'Copy'}
                       </button>
                    </div>
                    <pre className="p-8 text-indigo-300 font-mono text-sm overflow-x-auto leading-relaxed scrollbar-thin scrollbar-thumb-slate-700">
                      {jsonString}
                    </pre>
                  </div>
                ) : (
                  <>
                    {/* Visual Card Component */}
                    <div className="bg-slate-50 border border-slate-200 rounded-[2.5rem] p-6 lg:p-10 relative overflow-hidden group shadow-sm">
                       <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-600/5 rounded-full -mr-200 -mt-200 blur-[100px] pointer-events-none"></div>
                       
                       <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
                          <div className="shrink-0 relative">
                             <div className="w-32 h-32 bg-white rounded-[2rem] border border-slate-200 flex items-center justify-center text-slate-200 shadow-lg relative overflow-hidden group-hover:border-indigo-200 transition-colors">
                                <User size={80} className="opacity-10" />
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-50/50 to-transparent"></div>
                                <Fingerprint size={32} className="absolute bottom-5 right-5 text-indigo-600/20" />
                             </div>
                             <div className="absolute -top-2 -right-2 w-8 h-8 bg-emerald-500 rounded-full border-4 border-white flex items-center justify-center shadow-lg">
                                <Zap size={14} className="text-white" fill="currentColor" />
                             </div>
                          </div>
                          
                          <div className="flex-grow text-center md:text-left">
                             <div className="flex flex-wrap justify-center md:justify-start items-center gap-3 mb-3">
                                <h4 className="text-slate-900 text-4xl lg:text-5xl font-black tracking-tight leading-none">{data.name}</h4>
                                <span className="px-4 py-1.5 bg-indigo-600 text-white rounded-full text-[10px] font-bold shadow-lg shadow-indigo-100 uppercase tracking-widest">{data.gender}</span>
                             </div>
                             <div className="flex flex-wrap justify-center md:justify-start gap-8 text-slate-500 text-sm font-bold">
                                <span className="flex items-center gap-2"><Calendar size={18} className="text-indigo-600" /> {data.dob} ({data.age} Yrs)</span>
                                <span className="flex items-center gap-2"><Globe size={18} className="text-indigo-600" /> {data.country} Node</span>
                             </div>
                          </div>

                          <button 
                            onClick={copyAll}
                            className="w-full md:w-auto px-10 py-5 bg-[#006400] text-white rounded-[1.5rem] font-bold text-sm transition-all shadow-xl active:scale-95 flex items-center justify-center gap-3 group/btn"
                          >
                            {copiedField === 'all' ? <CheckCircle2 size={18} /> : <ClipboardCheck size={18} strokeWidth={3} />}
                            {copiedField === 'all' ? 'Copied' : 'Copy All'}
                          </button>
                       </div>
                    </div>

                    {/* Information Matrix - High Contrast Content */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                       {[
                         { label: 'Mobile Number', value: data.phone, icon: Smartphone, color: 'text-indigo-600 bg-indigo-50 border-indigo-100', id: 'ph' },
                         { label: 'Email Gateway', value: data.email, icon: Mail, color: 'text-sky-600 bg-sky-50 border-sky-100', id: 'em' },
                         { label: 'Residential Sector', value: data.address, icon: MapPin, color: 'text-rose-600 bg-rose-50 border-rose-100', id: 'ad' },
                         { label: 'City & Jurisdiction', value: `${data.city}, ${data.state}`, icon: Landmark, color: 'text-amber-600 bg-amber-50 border-amber-100', id: 'geo' },
                         { label: data.idLabel, value: data.nationalId, icon: ShieldCheck, color: 'text-emerald-600 bg-emerald-50 border-emerald-100', id: 'nid' },
                         { label: 'Postal Logic', value: data.zip, icon: Hash, color: 'text-violet-600 bg-violet-50 border-violet-100', id: 'zip' }
                       ].map(item => (
                         <div key={item.id} className="bg-white border border-slate-200 p-6 lg:p-8 rounded-[2rem] flex flex-col justify-between group hover:border-indigo-600 hover:shadow-xl transition-all relative overflow-hidden">
                            <div className="flex items-center gap-5 mb-6">
                               <div className={`w-12 h-12 ${item.color} rounded-xl flex items-center justify-center shrink-0 border group-hover:scale-105 transition-transform`}>
                                  <item.icon size={22} strokeWidth={3} />
                               </div>
                               <div>
                                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{item.label}</p>
                                  <h5 className="text-[17px] font-black text-slate-900 leading-tight mt-1">{item.value}</h5>
                               </div>
                            </div>
                            <button 
                              onClick={() => copyToClipboard(item.value, item.id)}
                              className={`w-full py-3 rounded-xl transition-all border font-bold text-[11px] flex items-center justify-center gap-2 ${copiedField === item.id ? 'bg-indigo-600 border-indigo-600 text-white' : 'bg-slate-50 border-slate-100 text-slate-500 hover:text-slate-900 hover:bg-slate-100'}`}
                            >
                              {copiedField === item.id ? <Check size={14} strokeWidth={4} /> : <Copy size={14} strokeWidth={3} />}
                              {copiedField === item.id ? 'Copied' : 'Copy'}
                            </button>
                         </div>
                       ))}
                    </div>

                    {/* Asset Card Component */}
                    <div className="pt-4">
                       <p className="text-[12px] font-bold text-slate-400 mb-6 px-4 flex items-center gap-2 uppercase tracking-widest">
                          <Terminal size={18} className="text-indigo-600" /> Authorized Asset Vault
                       </p>
                       <div className="bg-slate-50 rounded-[3rem] border border-slate-200 p-6 lg:p-10 flex flex-col xl:flex-row items-center justify-between gap-10">
                          <div className="w-full max-w-[420px] perspective-[1500px]">
                             <div className="aspect-[1.6/1] bg-slate-900 rounded-[2.5rem] p-8 text-white shadow-2xl relative overflow-hidden group border border-white/5 transition-transform duration-700 hover:scale-[1.02]">
                                <div className="absolute top-0 right-0 w-56 h-56 bg-indigo-600/20 rounded-bl-[100%] transition-transform group-hover:scale-125"></div>
                                <div className="flex justify-between items-start mb-10">
                                   <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center border border-white/10"><Landmark size={32} /></div>
                                   <div className="text-right">
                                      <span className="text-[9px] font-bold text-indigo-400 uppercase tracking-widest block mb-1">Encrypted Asset</span>
                                      <span className="text-[12px] font-bold italic">{data.cardType}</span>
                                   </div>
                                </div>
                                <p className="text-3xl font-black tracking-widest mb-10 text-white select-all drop-shadow-md">{data.cardNumber}</p>
                                <div className="flex justify-between items-end">
                                   <div>
                                      <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest mb-1">Identity</p>
                                      <p className="text-[13px] font-bold">{data.name}</p>
                                   </div>
                                   <div className="text-right">
                                      <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest mb-1">Expiry</p>
                                      <p className="text-[13px] font-bold font-mono tracking-widest">{data.expiry}</p>
                                   </div>
                                </div>
                             </div>
                          </div>

                          <div className="flex-grow grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
                             <div className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm">
                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Security Sequence</p>
                                <p className="text-slate-900 text-3xl font-black tracking-widest">{data.cvv}</p>
                             </div>
                             <div className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm flex flex-col justify-center">
                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Network Node</p>
                                <p className="text-indigo-600 text-2xl font-black italic flex items-center gap-2 uppercase">
                                   <Cpu size={20} className="animate-pulse" /> Verified
                                </p>
                             </div>
                             <button 
                              onClick={() => copyToClipboard(`${data.cardNumber} | ${data.expiry} | ${data.cvv}`, 'cc')}
                              className="col-span-1 sm:col-span-2 py-5 bg-white text-slate-900 rounded-2xl font-bold text-xs border-2 border-slate-900 flex items-center justify-center gap-3 active:scale-95 group hover:bg-slate-900 hover:text-white transition-all shadow-md"
                             >
                                <Copy size={18} strokeWidth={3} /> {copiedField === 'cc' ? 'Identity Copied' : 'Export Identity Details'}
                             </button>
                          </div>
                       </div>
                    </div>
                  </>
                )}
              </div>
            ) : (
              <div className="h-full flex items-center justify-center">
                <Loader2 size={64} className="text-indigo-600 animate-spin" strokeWidth={3} />
              </div>
            )}
          </div>

          {/* Footer Metadata Bar */}
          <div className="p-6 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-6 shrink-0 bg-white z-20">
             <div className="flex items-center gap-10">
                <div className="flex items-center gap-3">
                   <div className="w-2.5 h-2.5 bg-indigo-600 rounded-full animate-ping"></div>
                   <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Identity Socket Active</span>
                </div>
                <div className="flex items-center gap-3">
                   <ShieldCheck size={18} className="text-emerald-500" strokeWidth={3} />
                   <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Secure Sandbox Synthesis</span>
                </div>
             </div>
             <p className="text-[11px] font-bold text-slate-400 italic">Encrypted local session. Generated data for testing only.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FakeAddressGeneratorModal;
