
import React, { useState, useEffect, useMemo, useRef } from 'react';
import { 
  LayoutDashboard, 
  UserPlus, 
  Users, 
  Trophy, 
  Download, 
  Search, 
  Filter,
  Printer,
  Edit, 
  Trash2,
  School,
  FileText,
  TrendingUp,
  AlertCircle,
  Calculator,
  Percent,
  Save,
  PlusCircle,
  ArrowLeft,
  Settings2,
  X,
  ExternalLink,
  Award,
  CheckCircle2,
  Calendar,
  Hash,
  Fingerprint,
  Image as ImageIcon,
  DownloadCloud,
  CheckCircle,
  XCircle
} from 'lucide-react';
import { toPng } from 'html-to-image';
import { Student, ViewType, Division } from './types';
import { 
  calculateStandardSubject, 
  calculateComputer, 
  getDivision, 
  TOTAL_MAX_GT,
  DEFAULT_FULL_MARKS,
  STANDARD_SUBJECT_NAMES,
  DEFAULT_MAX_ATTENDANCE
} from './constants';

// --- Stable Sub-Components ---

const MatrixTable: React.FC<{ 
  formData: any; 
  setFormData: (data: any) => void;
  formResults: any[];
  formTotals: { mt: number; te: number; gt: number };
}> = ({ formData, setFormData, formResults, formTotals }) => (
  <div className="bg-slate-50/50 rounded-2xl border border-slate-100 overflow-hidden shadow-inner">
    <div className="overflow-x-auto">
      <table className="w-full text-left text-xs border-collapse">
        <thead>
          <tr className="bg-white/80 text-slate-400 font-black uppercase tracking-widest border-b border-slate-100">
            <th className="px-6 py-4">Subject Label (Editable)</th>
            <th className="px-6 py-4">Full Marks</th>
            <th className="px-6 py-4">Obtained</th>
            <th className="px-6 py-4">M.T (5)</th>
            <th className="px-6 py-4">T.e (20)</th>
            <th className="px-6 py-4">G.T (25)</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 bg-white">
          {formResults.map((res) => (
            <tr key={res.key} className="hover:bg-blue-50/50 transition-colors group">
              <td className="px-6 py-4">
                <div className="flex flex-col gap-1">
                  <input 
                    type="text"
                    value={formData.subjectNames[res.key]}
                    onChange={(e) => setFormData({
                      ...formData,
                      subjectNames: { ...formData.subjectNames, [res.key]: e.target.value }
                    })}
                    className="font-black text-slate-700 uppercase tracking-tight bg-transparent border-b border-dashed border-slate-200 focus:border-blue-500 outline-none w-full p-1"
                    placeholder={`Subject ${res.key}`}
                  />
                  {res.key === 'computer' && (
                    <button 
                      type="button"
                      onClick={() => setFormData({...formData, isComputerSplit: !formData.isComputerSplit})}
                      className={`flex items-center gap-1.5 w-fit px-2 py-1 rounded-md text-[9px] font-black uppercase transition-all shadow-sm mt-1 ${formData.isComputerSplit ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-500 hover:bg-slate-300'}`}
                    >
                      <Settings2 size={10} />
                      {formData.isComputerSplit ? 'Split: ON' : 'Split: OFF'}
                    </button>
                  )}
                </div>
              </td>
              <td className="px-6 py-4">
                {res.key === 'computer' && formData.isComputerSplit ? (
                  <div className="flex gap-2 min-w-max">
                    <div className="flex flex-col gap-1">
                      <span className="text-[8px] font-black text-slate-400 uppercase tracking-tighter">TH FM</span>
                      <input 
                        type="number" 
                        inputMode="decimal"
                        value={formData.fm_computerTheory ?? ''} 
                        onChange={(e) => setFormData({...formData, fm_computerTheory: e.target.value === '' ? '' : parseFloat(e.target.value)})} 
                        className="w-16 p-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-black text-slate-900 focus:border-blue-300 outline-none" 
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-[8px] font-black text-slate-400 uppercase tracking-tighter">PR FM</span>
                      <input 
                        type="number" 
                        inputMode="decimal"
                        value={formData.fm_computerPractical ?? ''} 
                        onChange={(e) => setFormData({...formData, fm_computerPractical: e.target.value === '' ? '' : parseFloat(e.target.value)})} 
                        className="w-16 p-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-black text-slate-900 focus:border-blue-300 outline-none" 
                      />
                    </div>
                  </div>
                ) : (
                  <input 
                    type="number" 
                    inputMode="decimal"
                    value={formData[`fm_${res.key}`] ?? ''} 
                    onChange={(e) => setFormData({ ...formData, [`fm_${res.key}`]: e.target.value === '' ? '' : parseFloat(e.target.value) })} 
                    className="w-20 p-2 bg-slate-50 border border-slate-200 rounded-lg font-black text-slate-900 text-sm outline-none focus:border-blue-300 focus:bg-white transition-all"
                  />
                )}
              </td>
              <td className="px-6 py-4">
                {res.key === 'computer' && formData.isComputerSplit ? (
                  <div className="flex gap-2 min-w-max">
                    <div className="flex flex-col gap-1">
                      <span className="text-[8px] font-black text-slate-400 uppercase tracking-tighter">Theory</span>
                      <input 
                        type="number" 
                        inputMode="decimal"
                        value={formData.computerTheory ?? ''} 
                        onChange={(e) => setFormData({...formData, computerTheory: e.target.value === '' ? '' : parseFloat(e.target.value)})} 
                        className="w-20 p-2 bg-white border-2 border-slate-100 rounded-lg text-sm font-black text-slate-900 focus:border-blue-500 outline-none placeholder:text-slate-300" 
                        placeholder="0"
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-[8px] font-black text-slate-400 uppercase tracking-tighter">Prac.</span>
                      <input 
                        type="number" 
                        inputMode="decimal"
                        value={formData.computerPractical ?? ''} 
                        onChange={(e) => setFormData({...formData, computerPractical: e.target.value === '' ? '' : parseFloat(e.target.value)})} 
                        className="w-20 p-2 bg-white border-2 border-slate-100 rounded-lg text-sm font-black text-slate-900 focus:border-blue-500 outline-none placeholder:text-slate-300" 
                        placeholder="0"
                      />
                    </div>
                  </div>
                ) : (
                  <input 
                    type="number" 
                    inputMode="decimal"
                    value={formData[res.key] ?? ''} 
                    onChange={(e) => setFormData({ ...formData, [res.key]: e.target.value === '' ? '' : parseFloat(e.target.value) })} 
                    className="w-24 p-2 bg-slate-50 border-2 border-slate-100 rounded-lg font-black text-slate-900 text-sm focus:border-blue-500 focus:bg-white outline-none placeholder:text-slate-300" 
                    placeholder="0"
                  />
                )}
              </td>
              <td className="px-6 py-4 font-black text-blue-600 tabular-nums">{res.mt.toFixed(2)}</td>
              <td className="px-6 py-4 font-black text-blue-600 tabular-nums">{res.te.toFixed(2)}</td>
              <td className="px-6 py-4 font-black text-green-600 bg-green-50/50 tabular-nums">{res.gt.toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
        <tfoot className="bg-[#0F172A] text-white font-black italic uppercase text-[10px] tracking-widest">
          <tr>
            <td className="px-6 py-5" colSpan={3}>Aggregate Academic Index</td>
            <td className="px-6 py-5 text-blue-400 tabular-nums">{formTotals.mt.toFixed(2)}</td>
            <td className="px-6 py-5 text-blue-400 tabular-nums">{formTotals.te.toFixed(2)}</td>
            <td className="px-6 py-5 text-green-400 bg-white/5 tabular-nums">{formTotals.gt.toFixed(2)}</td>
          </tr>
        </tfoot>
      </table>
    </div>
  </div>
);

// --- Report Modal Component ---

const ReportModal: React.FC<{ student: Student; onClose: () => void; globalMaxAttendance: number }> = ({ student, onClose, globalMaxAttendance }) => {
  const currentMaxAttendance = student.maxAttendance || globalMaxAttendance || DEFAULT_MAX_ATTENDANCE;
  const reportRef = useRef<HTMLDivElement>(null);
  const [isDownloading, setIsDownloading] = useState(false);
  
  const reportResults = useMemo(() => {
    const subjects = [
      { key: 'english', name: student.subjectNames.english || 'English', val: student.subjects.english, fm: DEFAULT_FULL_MARKS },
      { key: 'nepali', name: student.subjectNames.nepali || 'Nepali', val: student.subjects.nepali, fm: DEFAULT_FULL_MARKS },
      { key: 'maths', name: student.subjectNames.maths || 'Maths', val: student.subjects.maths, fm: DEFAULT_FULL_MARKS },
      { key: 'science', name: student.subjectNames.science || 'Science', val: student.subjects.science, fm: DEFAULT_FULL_MARKS },
      { key: 'social', name: student.subjectNames.social || 'Social', val: student.subjects.social, fm: DEFAULT_FULL_MARKS },
      { key: 'health', name: student.subjectNames.health || 'Health', val: student.subjects.health, fm: DEFAULT_FULL_MARKS },
    ];

    const res = subjects.map(s => ({
      name: s.name,
      obtained: s.val,
      fullMarks: s.fm,
      ...calculateStandardSubject(s.val, s.fm)
    }));

    const comp = calculateComputer(
      student.isComputerSplit,
      student.subjects.computer.theory,
      student.subjects.computer.practical,
      student.subjects.computer.total || 0,
      DEFAULT_FULL_MARKS,
      25,
      25
    );

    return [
      ...res, 
      { 
        name: student.subjectNames.computer || 'Computer', 
        obtained: student.isComputerSplit ? (student.subjects.computer.theory + student.subjects.computer.practical) : (student.subjects.computer.total || 0),
        fullMarks: DEFAULT_FULL_MARKS,
        ...comp 
      }
    ];
  }, [student]);

  const reportTotals = useMemo(() => {
    return reportResults.reduce((acc, curr) => ({
      mt: acc.mt + curr.mt,
      te: acc.te + curr.te,
      gt: acc.gt + curr.gt
    }), { mt: 0, te: 0, gt: 0 });
  }, [reportResults]);

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadImage = async () => {
    if (!reportRef.current) return;
    setIsDownloading(true);
    try {
      const dataUrl = await toPng(reportRef.current, {
        quality: 0.95,
        backgroundColor: '#ffffff',
        pixelRatio: 2,
      });
      const link = document.createElement('a');
      link.download = `Report_${student.name.replace(/\s+/g, '_')}.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error('Download failed', err);
      alert('Could not generate image. Please try again.');
    } finally {
      setIsDownloading(false);
    }
  };

  const isPassed = student.percentage >= 40;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#0F172A]/80 backdrop-blur-sm no-print">
      <div className="bg-white w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-[2.5rem] shadow-2xl animate-in zoom-in-95 duration-300 relative">
        
        {/* Modal Controls */}
        <div className="sticky top-0 right-0 p-4 lg:p-6 flex flex-wrap justify-end gap-3 bg-white/80 backdrop-blur-md z-10 border-b border-slate-50">
          <button 
            onClick={handleDownloadImage} 
            disabled={isDownloading}
            className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white font-black rounded-xl hover:bg-emerald-700 transition-all text-[10px] uppercase tracking-widest shadow-lg shadow-emerald-500/20 disabled:opacity-50"
          >
             {isDownloading ? 'Processing...' : <><DownloadCloud size={16} /> Save Image</>}
          </button>
          <button onClick={handlePrint} className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white font-black rounded-xl hover:bg-blue-700 transition-all text-[10px] uppercase tracking-widest shadow-lg shadow-blue-500/20">
             <Printer size={16} /> Print
          </button>
          <button onClick={onClose} className="p-2 bg-slate-100 text-slate-500 hover:bg-slate-200 rounded-xl transition-all">
             <X size={20} />
          </button>
        </div>

        {/* Official Report Content */}
        <div ref={reportRef} id="grade-sheet" className="p-6 lg:p-16 text-slate-900 bg-white">
          <div className="border-[6px] border-double border-slate-100 p-6 lg:p-12 relative overflow-hidden">
            
            <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none rotate-[-15deg]">
              <School size={500} />
            </div>

            <div className="text-center space-y-3 mb-10 relative z-10">
              <div className="flex justify-center mb-4">
                <div className="bg-blue-600 p-4 rounded-3xl text-white shadow-xl">
                  <School size={40} />
                </div>
              </div>
              <h1 className="text-3xl lg:text-4xl font-black tracking-tighter uppercase italic leading-none">BRIGHT FUTURE ACADEMY</h1>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em]">Strategic Results Management System v2.0</p>
              <div className="w-48 h-1 bg-blue-600 mx-auto rounded-full mt-4"></div>
              <h2 className="text-xl font-black uppercase tracking-[0.2em] pt-4">Official Academic Dossier</h2>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 py-6 px-6 bg-slate-50 rounded-3xl border border-slate-100 mb-8 relative z-10">
              <div className="col-span-2 lg:col-span-1">
                <span className="block text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1">Scholar Name</span>
                <span className="font-black text-slate-800 uppercase italic text-sm">{student.name}</span>
              </div>
              <div>
                <span className="block text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1">Roll No.</span>
                <span className="font-black text-slate-800 uppercase italic text-sm">{student.rollNo}</span>
              </div>
              <div>
                <span className="block text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1">Class</span>
                <span className="font-black text-slate-800 uppercase italic text-sm">{student.classSection}</span>
              </div>
              <div>
                <span className="block text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1">Scholar UID</span>
                <span className="font-black text-blue-600 uppercase tabular-nums text-sm">{student.uid || student.id.slice(0, 8).toUpperCase()}</span>
              </div>
              <div>
                <span className="block text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1">Attendance</span>
                <span className="font-black text-slate-800 tabular-nums text-sm">
                  {student.attendance !== undefined ? `${student.attendance} / ${currentMaxAttendance}` : 'N/A'}
                </span>
              </div>
            </div>

            <div className="mb-10 relative z-10 overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-[#0F172A] text-white">
                    <th className="px-4 py-3 text-left text-[9px] font-black uppercase tracking-widest border border-slate-700">Subjects</th>
                    <th className="px-4 py-3 text-center text-[9px] font-black uppercase tracking-widest border border-slate-700">F.M</th>
                    <th className="px-4 py-3 text-center text-[9px] font-black uppercase tracking-widest border border-slate-700">Obt.</th>
                    <th className="px-4 py-3 text-center text-[9px] font-black uppercase tracking-widest border border-slate-700">M.T (5)</th>
                    <th className="px-4 py-3 text-center text-[9px] font-black uppercase tracking-widest border border-slate-700">T.e (20)</th>
                    <th className="px-4 py-3 text-center text-[9px] font-black uppercase tracking-widest border border-slate-700">G.T (25)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {reportResults.map((res) => (
                    <tr key={res.name} className="bg-white">
                      <td className="px-4 py-3 font-black text-slate-700 uppercase italic text-xs border border-slate-100">{res.name}</td>
                      <td className="px-4 py-3 text-center font-bold text-slate-400 tabular-nums border border-slate-100">{res.fullMarks}</td>
                      <td className="px-4 py-3 text-center font-black text-slate-800 tabular-nums border border-slate-100">{res.obtained}</td>
                      <td className="px-4 py-3 text-center font-bold text-blue-600 tabular-nums border border-slate-100">{res.mt.toFixed(2)}</td>
                      <td className="px-4 py-3 text-center font-bold text-blue-600 tabular-nums border border-slate-100">{res.te.toFixed(2)}</td>
                      <td className="px-4 py-3 text-center font-black text-green-600 bg-green-50/20 tabular-nums border border-slate-100">{res.gt.toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
                <tfoot className="bg-slate-50 font-black text-[9px] uppercase tracking-widest">
                  <tr>
                    <td className="px-4 py-3 border border-slate-200" colSpan={3}>Aggregate Totals</td>
                    <td className="px-4 py-3 text-center text-blue-600 border border-slate-200 tabular-nums">{reportTotals.mt.toFixed(2)}</td>
                    <td className="px-4 py-3 text-center text-blue-600 border border-slate-200 tabular-nums">{reportTotals.te.toFixed(2)}</td>
                    <td className="px-4 py-3 text-center text-green-600 border border-slate-200 tabular-nums">{reportTotals.gt.toFixed(2)}</td>
                  </tr>
                </tfoot>
              </table>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-12 relative z-10">
              <div className="p-5 bg-slate-900 text-white rounded-2xl space-y-1">
                <span className="block text-[8px] font-black text-slate-400 uppercase tracking-widest">Total G.T</span>
                <span className="text-xl font-black italic tabular-nums">{student.totalGt}</span>
              </div>
              <div className="p-5 bg-blue-600 text-white rounded-2xl space-y-1">
                <span className="block text-[8px] font-black text-slate-100 uppercase tracking-widest">PERCENTAGE</span>
                <span className="text-xl font-black italic tabular-nums">{student.percentage}%</span>
              </div>
              <div className="p-5 bg-green-600 text-white rounded-2xl space-y-1">
                <span className="block text-[8px] font-black text-slate-100 uppercase tracking-widest">Merit Tier</span>
                <span className="text-lg font-black uppercase tracking-tight italic">{student.division}</span>
              </div>
              <div className="p-5 bg-amber-500 text-white rounded-2xl space-y-1">
                <span className="block text-[8px] font-black text-slate-100 uppercase tracking-widest">Class Rank</span>
                <span className="text-xl font-black italic tabular-nums">#{student.rank}</span>
              </div>
              <div className={`p-5 rounded-2xl space-y-1 text-white ${isPassed ? 'bg-emerald-600' : 'bg-rose-600'}`}>
                <span className="block text-[8px] font-black text-white/70 uppercase tracking-widest">RESULT</span>
                <span className="text-xl font-black italic uppercase">{isPassed ? 'PASS' : 'FAIL'}</span>
              </div>
            </div>

            <div className="flex justify-between items-end mt-16 relative z-10">
               <div className="space-y-4">
                  <div className="w-32 lg:w-48 h-px bg-slate-200"></div>
                  <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Registrar Seal</div>
               </div>
               <div className="text-center space-y-4">
                  <div className="w-48 lg:w-64 h-px bg-slate-200"></div>
                  <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Authorized Signature</div>
               </div>
            </div>

            <div className="mt-12 text-center text-[8px] font-bold text-slate-300 uppercase tracking-[0.5em] relative z-10">
              Generated via BRIGHT FUTURE Secure Network
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

// --- Attendance Progress Component ---
const AttendanceBar: React.FC<{ current?: number; max?: number }> = ({ current, max }) => {
  if (current === undefined || max === undefined || max === 0) return <div className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Not Recorded</div>;
  
  const percentage = Math.min(100, Math.max(0, (current / max) * 100));
  const getColor = () => {
    if (percentage >= 90) return 'bg-green-500';
    if (percentage >= 75) return 'bg-blue-500';
    if (percentage >= 50) return 'bg-amber-500';
    return 'bg-red-500';
  };

  return (
    <div className="w-32 lg:w-40">
      <div className="flex justify-between items-center mb-1.5 px-0.5">
        <span className="text-[9px] font-black text-slate-400 tabular-nums">{current}/{max}</span>
        <span className={`text-[9px] font-black tabular-nums ${percentage < 50 ? 'text-red-500' : 'text-slate-500'}`}>{Math.round(percentage)}%</span>
      </div>
      <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden shadow-inner">
        <div 
          className={`h-full ${getColor()} transition-all duration-700 ease-out shadow-sm`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};

// --- Main App Component ---

const App: React.FC = () => {
  const [students, setStudents] = useState<Student[]>([]);
  const [activeView, setActiveView] = useState<ViewType>('dashboard');
  const [editingStudentId, setEditingStudentId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [classFilter, setClassFilter] = useState('All');
  const [selectedStudentForReport, setSelectedStudentForReport] = useState<Student | null>(null);
  const [maxAttendance, setMaxAttendance] = useState(DEFAULT_MAX_ATTENDANCE);

  const initialFormState = {
    name: '',
    rollNo: '',
    uid: '',
    classSection: '',
    attendance: '',
    maxAttendance: '',
    english: 0,
    nepali: 0,
    maths: 0,
    science: 0,
    social: 0,
    health: 0,
    computer: 0,
    computerTheory: 0,
    computerPractical: 0,
    isComputerSplit: false,
    subjectNames: {
      english: 'English',
      nepali: 'Nepali',
      maths: 'Maths',
      science: 'Science',
      social: 'Social',
      health: 'Health',
      computer: 'Computer'
    },
    fm_english: DEFAULT_FULL_MARKS,
    fm_nepali: DEFAULT_FULL_MARKS,
    fm_maths: DEFAULT_FULL_MARKS,
    fm_science: DEFAULT_FULL_MARKS,
    fm_social: DEFAULT_FULL_MARKS,
    fm_health: DEFAULT_FULL_MARKS,
    fm_computer: DEFAULT_FULL_MARKS,
    fm_computerTheory: 25,
    fm_computerPractical: 25,
  };
  const [formData, setFormData] = useState(initialFormState);

  useEffect(() => {
    const saved = localStorage.getItem('bright_future_data_v2');
    const savedMaxAtt = localStorage.getItem('bright_future_max_att');
    if (saved) {
      try {
        setStudents(JSON.parse(saved));
      } catch (e) { console.error("Data parse error", e); }
    }
    if (savedMaxAtt) {
      setMaxAttendance(parseInt(savedMaxAtt));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('bright_future_data_v2', JSON.stringify(students));
    localStorage.setItem('bright_future_max_att', maxAttendance.toString());
  }, [students, maxAttendance]);

  const formResults = useMemo(() => {
    const res = STANDARD_SUBJECT_NAMES.map(key => ({
      key: key.toLowerCase(),
      name: formData.subjectNames[key.toLowerCase()] || key,
      ...calculateStandardSubject(Number(formData[key.toLowerCase()]) || 0, Number(formData[`fm_${key.toLowerCase()}`]) || DEFAULT_FULL_MARKS)
    }));

    const computerRes = calculateComputer(
      formData.isComputerSplit,
      Number(formData.computerTheory) || 0,
      Number(formData.computerPractical) || 0,
      Number(formData.computer) || 0,
      Number(formData.fm_computer) || DEFAULT_FULL_MARKS,
      Number(formData.fm_computerTheory) || 25,
      Number(formData.fm_computerPractical) || 25
    );

    return [...res, { key: 'computer', name: formData.subjectNames.computer || 'Computer', ...computerRes }];
  }, [formData]);

  const formTotals = useMemo(() => {
    return formResults.reduce((acc, curr) => ({
      mt: acc.mt + curr.mt,
      te: acc.te + curr.te,
      gt: acc.gt + curr.gt
    }), { mt: 0, te: 0, gt: 0 });
  }, [formResults]);

  const formPercentage = (formTotals.gt / TOTAL_MAX_GT) * 100;

  const processedStudents = useMemo(() => {
    const groups: Record<string, Student[]> = {};
    students.forEach(s => {
      if (!groups[s.classSection]) groups[s.classSection] = [];
      groups[s.classSection].push({...s});
    });

    Object.keys(groups).forEach(className => {
      groups[className].sort((a, b) => b.percentage - a.percentage);
      groups[className].forEach((s, idx) => {
        s.rank = idx + 1;
      });
    });

    return Object.values(groups).flat();
  }, [students]);

  const filteredStudents = useMemo(() => {
    return processedStudents.filter(s => {
      const matchesSearch = s.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesClass = classFilter === 'All' || s.classSection === classFilter;
      return matchesSearch && matchesClass;
    });
  }, [processedStudents, searchQuery, classFilter]);

  const classes = useMemo(() => {
    return ['All', ...Array.from(new Set(students.map(s => s.classSection)))].sort();
  }, [students]);

  const handleSaveResult = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.classSection) return alert("Missing required scholar information!");

    const newStudent: Student = {
      id: editingStudentId || crypto.randomUUID(),
      name: formData.name,
      rollNo: formData.rollNo,
      uid: formData.uid,
      classSection: formData.classSection,
      attendance: formData.attendance === '' ? undefined : Number(formData.attendance),
      maxAttendance: formData.maxAttendance === '' ? undefined : Number(formData.maxAttendance),
      isComputerSplit: formData.isComputerSplit,
      subjectNames: { ...formData.subjectNames },
      subjects: {
        english: Number(formData.english) || 0,
        nepali: Number(formData.nepali) || 0,
        maths: Number(formData.maths) || 0,
        science: Number(formData.science) || 0,
        social: Number(formData.social) || 0,
        health: Number(formData.health) || 0,
        computer: {
          theory: Number(formData.computerTheory) || 0,
          practical: Number(formData.computerPractical) || 0,
          total: Number(formData.computer) || 0
        }
      },
      totalGt: Number(formTotals.gt.toFixed(2)),
      percentage: Number(formPercentage.toFixed(2)),
      division: getDivision(formPercentage)
    };

    if (editingStudentId) {
      setStudents(prev => prev.map(s => s.id === editingStudentId ? newStudent : s));
      setEditingStudentId(null);
    } else {
      setStudents(prev => [...prev, newStudent]);
    }

    setFormData(initialFormState);
    setActiveView('records');
  };

  const handleEdit = (student: Student) => {
    setEditingStudentId(student.id);
    setFormData({
      ...initialFormState,
      name: student.name,
      rollNo: student.rollNo,
      uid: student.uid || '',
      classSection: student.classSection,
      attendance: student.attendance !== undefined ? student.attendance.toString() : '',
      maxAttendance: student.maxAttendance !== undefined ? student.maxAttendance.toString() : '',
      isComputerSplit: student.isComputerSplit,
      subjectNames: student.subjectNames || initialFormState.subjectNames,
      english: student.subjects.english,
      nepali: student.subjects.nepali,
      maths: student.subjects.maths,
      science: student.subjects.science,
      social: student.subjects.social,
      health: student.subjects.health,
      computer: student.subjects.computer.total || 0,
      computerTheory: student.subjects.computer.theory,
      computerPractical: student.subjects.computer.practical,
    });
    setActiveView('entry');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = (id: string) => {
    if (confirm('Permanently remove this scholar record?')) {
      setStudents(prev => prev.filter(s => s.id !== id));
    }
  };

  const exportData = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(students, null, 2));
    const a = document.createElement('a');
    a.href = dataStr;
    a.download = `bright_future_backup_${new Date().toISOString().split('T')[0]}.json`;
    a.click();
  };

  return (
    <div className="flex flex-col lg:flex-row min-h-screen bg-slate-50 text-slate-900">
      
      {selectedStudentForReport && (
        <ReportModal 
          student={selectedStudentForReport} 
          onClose={() => setSelectedStudentForReport(null)} 
          globalMaxAttendance={maxAttendance}
        />
      )}

      {/* Sidebar Navigation */}
      <aside className="no-print hidden lg:flex flex-col w-72 bg-[#0F172A] text-white p-6 sticky top-0 h-screen shadow-2xl border-r border-slate-800">
        <div className="flex items-center gap-3 mb-10 px-2" onClick={() => setActiveView('dashboard')} style={{ cursor: 'pointer' }}>
          <div className="bg-blue-600 p-2.5 rounded-xl shadow-lg shadow-blue-500/20">
            <School size={28} className="text-white" />
          </div>
          <h1 className="text-xl font-black tracking-tighter uppercase italic leading-none">
            BRIGHT FUTURE<br/><span className="text-[9px] text-blue-400 tracking-[0.3em] font-black not-italic">V2.0 SYSTEMS</span>
          </h1>
        </div>
        
        <nav className="space-y-1.5 flex-1">
          <NavButton active={activeView === 'dashboard'} onClick={() => setActiveView('dashboard')} icon={<LayoutDashboard size={20} />} label="Command Center" />
          <NavButton active={activeView === 'entry'} onClick={() => { setActiveView('entry'); setEditingStudentId(null); setFormData(initialFormState); }} icon={<UserPlus size={20} />} label="Add Scholar" />
          <NavButton active={activeView === 'records'} onClick={() => setActiveView('records')} icon={<Users size={20} />} label="Database" />
          <NavButton active={activeView === 'rankings'} onClick={() => setActiveView('rankings')} icon={<Trophy size={20} />} label="Rankings" />
        </nav>

        <div className="mt-auto pt-6 border-t border-slate-800 space-y-4">
          <button onClick={exportData} className="flex items-center gap-3 w-full p-3.5 text-slate-400 hover:text-white hover:bg-slate-800/50 rounded-xl transition-all text-[10px] font-black uppercase tracking-widest">
            <Download size={18} /> Export Registry
          </button>
        </div>
      </aside>

      {/* Mobile Navigation */}
      <div className="no-print lg:hidden bg-[#0F172A] text-white p-4 flex justify-between items-center shadow-xl sticky top-0 z-50">
        <div className="flex items-center gap-2" onClick={() => setActiveView('dashboard')}>
          <School size={22} className="text-blue-500" />
          <span className="font-black tracking-tighter uppercase italic">BRIGHT FUTURE</span>
        </div>
        <div className="flex gap-1.5">
          <button onClick={() => setActiveView('dashboard')} className={`p-2.5 rounded-xl transition-all ${activeView === 'dashboard' ? 'bg-blue-600 shadow-lg shadow-blue-500/20' : 'bg-slate-800'}`}><LayoutDashboard size={18}/></button>
          <button onClick={() => setActiveView('entry')} className={`p-2.5 rounded-xl transition-all ${activeView === 'entry' ? 'bg-blue-600 shadow-lg shadow-blue-500/20' : 'bg-slate-800'}`}><UserPlus size={18}/></button>
          <button onClick={() => setActiveView('records')} className={`p-2.5 rounded-xl transition-all ${activeView === 'records' ? 'bg-blue-600 shadow-lg shadow-blue-500/20' : 'bg-slate-800'}`}><Users size={18}/></button>
          <button onClick={() => setActiveView('rankings')} className={`p-2.5 rounded-xl transition-all ${activeView === 'rankings' ? 'bg-blue-600 shadow-lg shadow-blue-500/20' : 'bg-slate-800'}`}><Trophy size={18}/></button>
        </div>
      </div>

      <main className="flex-1 p-4 lg:p-10 max-w-[1500px] mx-auto w-full overflow-x-hidden">
        {/* Header */}
        <header className="no-print mb-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight uppercase italic leading-none">
              {activeView === 'dashboard' ? 'Dashboard' : activeView === 'entry' ? (editingStudentId ? 'Modify Record' : 'Enrollment') : activeView}
            </h2>
            <div className="flex items-center gap-2 text-slate-400 font-bold text-[10px] mt-2 uppercase tracking-widest">
              <span className="w-8 h-0.5 bg-blue-600"></span>
              Strategic Result Management
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors" size={16} />
              <input type="text" placeholder="Search scholars..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-2xl focus:ring-4 focus:ring-blue-500/5 focus:border-blue-500 transition-all w-full sm:w-64 text-sm font-bold placeholder:text-slate-300" />
            </div>
            <div className="relative">
              <Filter className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <select value={classFilter} onChange={(e) => setClassFilter(e.target.value)} className="pl-12 pr-10 py-3 bg-white border border-slate-200 rounded-2xl focus:ring-4 focus:ring-blue-500/5 focus:border-blue-500 appearance-none cursor-pointer text-sm font-black uppercase tracking-tight min-w-[150px]">
                {classes.map(c => <option key={c} value={c}>{c === 'All' ? 'All Classes' : `Class ${c}`}</option>)}
              </select>
            </div>
          </div>
        </header>

        {activeView === 'dashboard' && (
          <div className="no-print space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Stats Overview */}
            <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatCard label="Total Scholars" value={students.length} trend="+Active" icon={<Users size={20}/>} color="blue" />
              <StatCard label="Academic Sections" value={classes.length - 1} trend="Verified" icon={<School size={20}/>} color="indigo" />
              <StatCard label="Distinction Tier" value={students.filter(s => s.division === Division.DISTINCTION).length} trend="Elite" icon={<Trophy size={20}/>} color="amber" />
              <StatCard label="Success Ratio" value={students.length ? `${Math.round((students.filter(s => s.division !== Division.FAIL).length / students.length) * 100)}%` : '0%'} trend="Aggregate" icon={<TrendingUp size={20}/>} color="emerald" />
            </section>

            {/* Quick Entry / Calculator */}
            <section className="space-y-6">
              <div className="flex items-center justify-between px-2">
                <h3 className="font-black text-slate-800 uppercase tracking-tighter flex items-center gap-3 text-lg">
                  <PlusCircle className="text-blue-600" size={24} />
                  Rapid Score Assessment
                </h3>
                <div className="flex gap-3">
                    <span className="text-[10px] font-black px-4 py-1.5 bg-blue-50 text-blue-600 rounded-full border border-blue-100 tabular-nums">LIVE G.T: {formTotals.gt.toFixed(2)}</span>
                    <span className="text-[10px] font-black px-4 py-1.5 bg-green-50 text-green-600 rounded-full border border-green-100 tabular-nums">{formPercentage.toFixed(2)}%</span>
                </div>
              </div>

              <div className="bg-white p-6 lg:p-8 rounded-[2.5rem] shadow-2xl shadow-slate-200/50 border border-slate-100">
                <form onSubmit={handleSaveResult} className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <FormInput label="Full Name" value={formData.name} onChange={v => setFormData({...formData, name: v})} required placeholder="Enter full name" />
                    <FormInput label="Roll No." value={formData.rollNo} onChange={v => setFormData({...formData, rollNo: v})} required placeholder="e.g. 15" icon={<Hash size={14} />} />
                    <FormInput label="Student UID (Optional)" value={formData.uid} onChange={v => setFormData({...formData, uid: v})} placeholder="e.g. BF-1002" icon={<Fingerprint size={14} />} />
                    <FormInput label="Class" value={formData.classSection} onChange={v => setFormData({...formData, classSection: v})} required placeholder="e.g. 10-A" />
                    <FormInput label="Attendance (Optional)" type="number" value={formData.attendance} onChange={v => setFormData({...formData, attendance: v})} placeholder="0" />
                    <FormInput label="Max Att. (Optional)" type="number" value={formData.maxAttendance} onChange={v => setFormData({...formData, maxAttendance: v})} placeholder={maxAttendance.toString()} />
                  </div>
                  
                  <div className="space-y-4">
                    <MatrixTable 
                      formData={formData} 
                      setFormData={setFormData} 
                      formResults={formResults} 
                      formTotals={formTotals} 
                    />
                  </div>

                  <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-black py-5 rounded-2xl transition-all shadow-xl shadow-blue-500/20 uppercase tracking-[0.2em] text-xs flex items-center justify-center gap-3 group active:scale-[0.98]">
                    <Save size={18} className="group-hover:scale-110 transition-transform" />
                    Finalize & Commit to Database
                  </button>
                </form>
              </div>
            </section>

            <section className="grid grid-cols-1 lg:grid-cols-3 gap-8 pb-10">
              <div className="lg:col-span-2 bg-white p-10 rounded-[2.5rem] shadow-xl border border-slate-100">
                <h3 className="text-xl font-black text-slate-800 mb-8 flex items-center gap-3 uppercase tracking-tight">
                  <TrendingUp size={24} className="text-blue-600" />
                  Class Performance Index
                </h3>
                <div className="space-y-8">
                  {classes.filter(c => c !== 'All').map(cls => {
                    const clsStudents = students.filter(s => s.classSection === cls);
                    const avg = clsStudents.reduce((acc, s) => acc + s.percentage, 0) / (clsStudents.length || 1);
                    return (
                      <div key={cls} className="group">
                        <div className="flex justify-between text-[11px] font-black uppercase text-slate-400 mb-2.5 px-1">
                          <span className="group-hover:text-slate-600 transition-colors">Class {cls} PERCENTAGE</span>
                          <span className="text-blue-600 tabular-nums">{avg.toFixed(1)}% AVG</span>
                        </div>
                        <div className="h-4 w-full bg-slate-50 rounded-full overflow-hidden shadow-inner border border-slate-100">
                          <div className="h-full bg-gradient-to-r from-blue-500 via-indigo-500 to-indigo-600 transition-all duration-1000 group-hover:brightness-110" style={{ width: `${avg}%` }}></div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="bg-white p-10 rounded-[2.5rem] shadow-xl border border-slate-100">
                <h3 className="text-xl font-black text-slate-800 mb-8 flex items-center gap-3 uppercase tracking-tight">
                  <AlertCircle size={24} className="text-blue-600" />
                  Utility Access
                </h3>
                <div className="space-y-4">
                  <ActionButton onClick={() => setActiveView('records')} label="Browse Archive" icon={<FileText size={20}/>} />
                  <ActionButton onClick={() => setActiveView('rankings')} label="Global Standings" icon={<Trophy size={20}/>} />
                  
                  <div className="pt-6 mt-4 border-t border-slate-100 space-y-4">
                    <div className="px-1">
                      <label className="block text-[9px] font-black text-slate-400 uppercase tracking-widest mb-2">Global Max Attendance</label>
                      <input 
                        type="number" 
                        value={maxAttendance} 
                        onChange={(e) => setMaxAttendance(parseInt(e.target.value) || 0)}
                        className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-black outline-none focus:border-blue-500 transition-all shadow-sm"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}

        {activeView === 'entry' && (
          <div className="max-w-6xl mx-auto animate-in zoom-in-95 slide-in-from-top-4 duration-500 space-y-8 pb-10">
             <div className="flex items-center justify-between">
                <button onClick={() => setActiveView('dashboard')} className="flex items-center gap-3 text-slate-400 hover:text-blue-600 font-black uppercase text-[11px] tracking-[0.2em] transition-all group">
                  <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" /> 
                  Return to Command Center
                </button>
             </div>

             <div className="bg-white p-8 lg:p-14 rounded-[3rem] shadow-2xl border border-slate-100">
                <div className="mb-12 flex items-center gap-6 border-b border-slate-50 pb-10">
                  <div className="p-5 bg-blue-600 rounded-3xl text-white shadow-2xl shadow-blue-500/30"><UserPlus size={40}/></div>
                  <div>
                    <h3 className="text-3xl font-black text-slate-800 tracking-tighter uppercase italic">{editingStudentId ? 'Refine Record' : 'Enroll Scholar'}</h3>
                    <p className="text-slate-400 font-bold uppercase text-[11px] tracking-[0.3em] mt-1">BRIGHT FUTURE ACADEMY</p>
                  </div>
                </div>

                <form onSubmit={handleSaveResult} className="space-y-10">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <FormInput label="Full Name" value={formData.name} onChange={v => setFormData({...formData, name: v})} required placeholder="e.g. Alexander Pierce" />
                    <FormInput label="Roll No." value={formData.rollNo} onChange={v => setFormData({...formData, rollNo: v})} required placeholder="e.g. 15" icon={<Hash size={14} />} />
                    <FormInput label="Student UID (Optional)" value={formData.uid} onChange={v => setFormData({...formData, uid: v})} placeholder="e.g. BF-1002" icon={<Fingerprint size={14} />} />
                    <FormInput label="Class" value={formData.classSection} onChange={v => setFormData({...formData, classSection: v})} required placeholder="e.g. 10-A" />
                    <FormInput label="Attendance (Optional)" type="number" value={formData.attendance} onChange={v => setFormData({...formData, attendance: v})} placeholder="0" />
                    <FormInput label="Max. Attendance (Optional)" type="number" value={formData.maxAttendance} onChange={v => setFormData({...formData, maxAttendance: v})} placeholder={maxAttendance.toString()} />
                  </div>

                  <div className="space-y-6">
                    <MatrixTable 
                      formData={formData} 
                      setFormData={setFormData} 
                      formResults={formResults} 
                      formTotals={formTotals} 
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row gap-5 pt-8">
                    <button type="submit" className="flex-[2] bg-blue-600 hover:bg-blue-700 text-white font-black py-6 rounded-3xl transition-all shadow-2xl shadow-blue-500/30 active:scale-[0.98] text-sm tracking-[0.2em] uppercase">
                      {editingStudentId ? 'Sync Record' : 'Enroll Scholar'}
                    </button>
                    <button type="button" onClick={() => setActiveView('dashboard')} className="flex-1 px-10 py-6 bg-slate-50 text-slate-500 hover:bg-slate-100 rounded-3xl font-black uppercase text-xs tracking-[0.2em] transition-all border border-slate-100">
                      Discard
                    </button>
                  </div>
                </form>
             </div>
          </div>
        )}

        {activeView === 'records' && (
          <div className="bg-white rounded-[2.5rem] shadow-2xl border border-slate-100 overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-700 pb-10">
            <div className="p-8 lg:p-10 bg-slate-50/50 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-4">
              <div className="flex items-center gap-4">
                 <div className="p-3 bg-white rounded-2xl shadow-sm border border-slate-200"><Users size={24} className="text-blue-600" /></div>
                 <div>
                    <span className="text-[11px] font-black text-slate-400 uppercase tracking-[0.3em] block">Active Registry</span>
                    <span className="text-xl font-black text-slate-800 uppercase italic tracking-tighter">{filteredStudents.length} Scholars</span>
                 </div>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-slate-50/30 text-slate-400 text-[10px] font-black uppercase tracking-[0.3em]">
                    <th className="px-8 py-6">Roll No</th>
                    <th className="px-8 py-6">Identity</th>
                    <th className="px-8 py-6">Class</th>
                    <th className="px-8 py-6">Attendance</th>
                    <th className="px-8 py-6 text-center">Score</th>
                    <th className="px-8 py-6 text-center">PERCENTAGE</th>
                    <th className="px-8 py-6">Tier</th>
                    <th className="px-8 py-6 text-right">Utility</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredStudents.map((s) => (
                    <tr key={s.id} className="hover:bg-blue-50/30 transition-all group">
                      <td className="px-8 py-8 font-black text-slate-400 tabular-nums">#{s.rollNo}</td>
                      <td className="px-8 py-8">
                         <div className="flex items-center gap-5 cursor-pointer" onClick={() => setSelectedStudentForReport(s)}>
                            <div className="w-12 h-12 bg-white border border-slate-200 rounded-2xl flex items-center justify-center font-black text-slate-400 shadow-sm transition-transform group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-500">{s.name.charAt(0)}</div>
                            <div>
                                <div className="font-black text-slate-900 text-base tracking-tighter uppercase italic group-hover:text-blue-600 transition-colors">{s.name}</div>
                                <div className="text-[11px] font-black text-blue-500 uppercase tracking-[0.2em] mt-1 bg-blue-50 px-2 py-0.5 rounded-md border border-blue-100 inline-block">UID: {s.uid || s.id.slice(0, 8).toUpperCase()}</div>
                            </div>
                         </div>
                      </td>
                      <td className="px-8 py-8">
                        <span className="px-4 py-2 bg-slate-100 border border-slate-200 rounded-xl text-[10px] font-black text-slate-700 uppercase tracking-tighter shadow-sm">
                          {s.classSection}
                        </span>
                      </td>
                      <td className="px-8 py-8">
                         <AttendanceBar current={s.attendance} max={s.maxAttendance || maxAttendance} />
                      </td>
                      <td className="px-8 py-8 text-center font-mono font-bold text-slate-500 tabular-nums">{s.totalGt}</td>
                      <td className="px-8 py-8 text-center">
                         <div className="font-black text-blue-600 text-lg tabular-nums">{s.percentage}%</div>
                      </td>
                      <td className="px-8 py-8">
                        <span className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest border shadow-sm ${getDivisionColor(s.division)}`}>
                          {s.division}
                        </span>
                      </td>
                      <td className="px-8 py-8 text-right">
                        <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-all">
                          <button onClick={() => setSelectedStudentForReport(s)} className="p-3 text-slate-600 bg-white border border-slate-100 hover:bg-slate-600 hover:text-white rounded-xl shadow-sm transition-all" title="View Report"><ExternalLink size={16}/></button>
                          <button onClick={() => handleEdit(s)} className="p-3 text-blue-600 bg-white border border-blue-100 hover:bg-blue-600 hover:text-white rounded-xl shadow-sm transition-all" title="Edit"><Edit size={16}/></button>
                          <button onClick={() => handleDelete(s.id)} className="p-3 text-red-600 bg-white border border-red-100 hover:bg-red-600 hover:text-white rounded-xl shadow-sm transition-all" title="Delete"><Trash2 size={16}/></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {filteredStudents.length === 0 && <tr><td colSpan={8} className="py-32 text-center text-slate-300 font-bold italic uppercase tracking-[0.2em] text-xs">No records matching search query</td></tr>}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeView === 'rankings' && (
          <div className="bg-white rounded-[3rem] shadow-2xl border border-slate-100 overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-700 pb-10">
             <div className="p-10 lg:p-14 border-b border-slate-100 flex items-center gap-6">
                <div className="p-5 bg-amber-100 rounded-3xl text-amber-600 shadow-xl border border-amber-200"><Trophy size={48} /></div>
                <div>
                    <span className="text-[11px] font-black text-amber-500 uppercase tracking-[0.4em] block mb-1">Elite Performance</span>
                    <h3 className="text-4xl font-black text-slate-800 uppercase italic tracking-tighter leading-none">Leaderboard</h3>
                </div>
             </div>
             <div className="overflow-x-auto">
               <table className="w-full text-left">
                 <thead>
                   <tr className="bg-slate-50/50 text-slate-400 text-[11px] font-black uppercase tracking-[0.3em]">
                     <th className="px-12 py-8">Standings</th>
                     <th className="px-12 py-8">Scholar Identity</th>
                     <th className="px-12 py-8">Class</th>
                     <th className="px-12 py-8 text-center">PERCENTAGE</th>
                     <th className="px-12 py-8">Academic Tier</th>
                     <th className="px-12 py-8">RESULTS</th>
                   </tr>
                 </thead>
                 <tbody className="divide-y divide-slate-100">
                   {filteredStudents.map((s) => (
                     <tr key={s.id} className="hover:bg-amber-50/20 transition-all group cursor-pointer" onClick={() => setSelectedStudentForReport(s)}>
                       <td className="px-12 py-10">
                         <div className={`w-14 h-14 rounded-2xl flex items-center justify-center font-black text-xl shadow-xl transition-all group-hover:scale-110 ${s.rank === 1 ? 'bg-amber-500 text-white shadow-amber-500/30' : s.rank === 2 ? 'bg-slate-300 text-white shadow-slate-300/30' : s.rank === 3 ? 'bg-orange-400 text-white shadow-orange-400/30' : 'bg-slate-100 text-slate-400'}`}>
                           {s.rank}
                         </div>
                       </td>
                       <td className="px-12 py-10">
                           <div className="font-black text-slate-900 uppercase italic text-lg tracking-tighter group-hover:text-blue-600 transition-colors">{s.name}</div>
                           <div className="flex items-center gap-2 mt-1">
                              <CheckCircle2 size={10} className="text-green-500" />
                              <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Roll: {s.rollNo}</div>
                           </div>
                       </td>
                       <td className="px-12 py-10 font-black text-slate-500 text-xs uppercase tracking-widest">{s.classSection}</td>
                       <td className="px-12 py-10 text-center font-black text-3xl text-blue-600 tabular-nums">{s.percentage}%</td>
                       <td className="px-12 py-10">
                          <span className={`px-5 py-3 rounded-2xl text-[10px] font-black uppercase border shadow-md tracking-widest ${getDivisionColor(s.division)}`}>
                             {s.division}
                          </span>
                       </td>
                       <td className="px-12 py-10">
                          <div className={`flex items-center gap-2 px-4 py-2 rounded-xl font-black text-[11px] uppercase tracking-widest border shadow-sm w-fit ${s.percentage >= 40 ? 'bg-emerald-50 text-emerald-600 border-emerald-200' : 'bg-rose-50 text-rose-600 border-rose-200'}`}>
                            {s.percentage >= 40 ? <CheckCircle size={14} /> : <XCircle size={14} />}
                            {s.percentage >= 40 ? 'PASS' : 'FAIL'}
                          </div>
                       </td>
                     </tr>
                   ))}
                   {filteredStudents.length === 0 && <tr><td colSpan={6} className="py-32 text-center text-slate-300 font-bold italic uppercase tracking-[0.2em] text-xs">No records found for leaderboard</td></tr>}
                 </tbody>
               </table>
             </div>
          </div>
        )}
      </main>
    </div>
  );
};

// UI Components
const NavButton: React.FC<{ active: boolean; onClick: () => void; icon: React.ReactNode; label: string }> = ({ active, onClick, icon, label }) => (
  <button onClick={onClick} className={`flex items-center gap-4 w-full p-4 rounded-2xl transition-all relative group ${active ? 'bg-blue-600 text-white shadow-xl shadow-blue-500/30 translate-x-1.5' : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'}`}>
    <div className={`transition-transform duration-300 ${active ? 'scale-110' : 'group-hover:scale-110'}`}>{icon}</div>
    <span className="font-black tracking-[0.1em] text-[10px] uppercase">{label}</span>
    {active && <div className="absolute right-4 w-2 h-2 bg-white rounded-full shadow-inner"></div>}
  </button>
);

const SummaryCard: React.FC<{ label: string; value: string; color: string; bg: string; icon: React.ReactNode }> = ({ label, value, color, bg, icon }) => (
  <div className="p-6 rounded-[2rem] border border-slate-100 shadow-xl bg-white flex items-center gap-5 hover:-translate-y-2 transition-transform duration-300">
    <div className={`p-4 rounded-2xl ${bg} ${color} shadow-sm`}>{icon}</div>
    <div>
      <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-0.5">{label}</p>
      <div className={`text-2xl font-black ${color} tabular-nums tracking-tighter`}>{value}</div>
    </div>
  </div>
);

const StatCard: React.FC<{ label: string; value: string | number; trend: string; icon: React.ReactNode; color: string }> = ({ label, value, trend, icon, color }) => {
  const clrMap: any = { 
    blue: 'bg-blue-50 text-blue-600 border-blue-100', 
    indigo: 'bg-indigo-50 text-indigo-600 border-indigo-100', 
    amber: 'bg-amber-50 text-amber-600 border-amber-100', 
    emerald: 'bg-emerald-50 text-emerald-600 border-emerald-100' 
  };
  return (
    <div className="bg-white p-7 rounded-[2.5rem] shadow-xl border border-slate-100 flex items-start gap-5 hover:shadow-2xl hover:border-blue-100 transition-all duration-300 cursor-default group">
      <div className={`p-4 rounded-2xl ${clrMap[color]} shadow-sm group-hover:scale-110 transition-transform border`}>{icon}</div>
      <div>
        <p className="text-[11px] font-black text-slate-400 uppercase tracking-[0.3em] mb-1.5">{label}</p>
        <div className="text-3xl font-black text-slate-900 leading-none tracking-tighter tabular-nums">{value}</div>
        <div className="flex items-center gap-1.5 mt-2.5">
           <div className={`w-1.5 h-1.5 rounded-full ${clrMap[color].split(' ')[1]}`}></div>
           <p className="text-[10px] font-bold text-slate-400 uppercase italic tracking-widest">{trend}</p>
        </div>
      </div>
    </div>
  );
};

const FormInput: React.FC<{ label: string; value: any; onChange: (v: string) => void; type?: string; required?: boolean; placeholder?: string; icon?: React.ReactNode }> = ({ label, value, onChange, type = 'text', required, placeholder, icon }) => (
  <div className="space-y-2">
    <label className="flex items-center gap-2 text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] ml-2">
      {icon}
      {label}
    </label>
    <input 
      type={type} 
      inputMode={type === 'number' ? 'decimal' : 'text'}
      value={value ?? ''} 
      onChange={(e) => onChange(e.target.value)} 
      required={required} 
      placeholder={placeholder}
      className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:border-blue-500 focus:ring-8 focus:ring-blue-500/5 focus:bg-white transition-all font-black text-slate-900 text-sm outline-none placeholder:text-slate-300" 
    />
  </div>
);

const ActionButton: React.FC<{ label: string; icon: React.ReactNode; onClick: () => void }> = ({ label, icon, onClick }) => (
  <button onClick={onClick} className="w-full p-5 bg-slate-50 border border-slate-100 rounded-[1.5rem] text-left hover:bg-white hover:shadow-2xl hover:border-blue-200 transition-all duration-300 flex items-center gap-5 group active:scale-[0.97]">
    <div className="p-3 bg-white rounded-xl text-slate-400 group-hover:text-blue-600 transition-colors shadow-sm group-hover:shadow-md border border-slate-100">{icon}</div>
    <span className="text-[11px] font-black text-slate-600 uppercase tracking-[0.2em] group-hover:text-slate-800 transition-colors">{label}</span>
  </button>
);

const getDivisionColor = (div: Division) => {
  switch (div) {
    case Division.DISTINCTION: return 'bg-amber-50 text-amber-600 border-amber-200';
    case Division.FIRST: return 'bg-blue-50 text-blue-600 border-blue-200';
    case Division.SECOND: return 'bg-indigo-50 text-indigo-600 border-indigo-200';
    case Division.THIRD: return 'bg-slate-50 text-slate-500 border-slate-200';
    case Division.FAIL: return 'bg-red-50 text-red-600 border-red-200';
    default: return 'bg-slate-100 text-slate-600 border-slate-200';
  }
};

export default App;
