import { Link, useNavigate } from "react-router-dom";
import { TopBar } from "@/components/layout/TopBar";
import { useState } from "react";
import { cn } from "@/lib/utils";

const categories = ["Kebutuhan", "Keinginan", "Produktif", "Hiburan", "Pendidikan"];

export function AnalysisScreen() {
  const navigate = useNavigate();
  const [selectedCat, setSelectedCat] = useState("Kebutuhan");
  const [urgency, setUrgency] = useState(3);

  const urgencyLabels = [
    "Tidak Penting",
    "Biasa Saja",
    "Penting",
    "Mendesak",
    "Sangat Mendesak",
  ];

  return (
    <div className="flex-1 flex flex-col pb-6 relative h-full">
      <TopBar title="Finwise" />
      
      <main className="flex-1 px-5 pt-6 flex flex-col gap-10 max-w-md mx-auto w-full">
        <section>
          <h2 className="text-[28px] font-bold leading-[36px] tracking-tight text-on-surface mb-2">Analisis Pembelian Baru</h2>
          <p className="text-[16px] text-on-surface-variant">Mari pertimbangkan sebelum membeli.</p>
        </section>

        <form className="flex flex-col gap-6 flex-1" onSubmit={e => { e.preventDefault(); navigate("/recommendation"); }}>
          
          {/* Name */}
          <div className="flex flex-col gap-2">
            <label className="text-[14px] font-medium text-on-surface">Nama Barang</label>
            <input 
              type="text"
              placeholder="Contoh: Sepatu Baru"
              className="w-full bg-surface-container-low border border-outline-variant focus:border-primary focus:outline-none focus:ring-0 px-4 py-3 text-[16px] text-on-surface transition-colors placeholder:text-outline-variant rounded"
              required
            />
          </div>

          {/* Price */}
          <div className="flex flex-col gap-2">
            <label className="text-[14px] font-medium text-on-surface">Harga Barang</label>
            <div className="relative flex items-center bg-surface-container-low border border-outline-variant focus-within:border-primary rounded transition-colors">
              <span className="pl-4 text-[16px] text-on-surface-variant select-none">Rp</span>
              <input 
                type="number"
                placeholder="0"
                className="w-full bg-transparent border-none focus:ring-0 px-3 py-3 text-[16px] text-on-surface placeholder:text-outline-variant outline-none"
                required
              />
            </div>
          </div>

          {/* Category */}
          <div className="flex flex-col gap-2">
            <label className="text-[14px] font-medium text-on-surface">Kategori Pembelian</label>
            <div className="flex flex-wrap gap-3">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCat(cat)}
                  className={cn(
                    "px-4 py-2 rounded-full border text-[14px] font-medium transition-all active:scale-95",
                    selectedCat === cat 
                      ? "border-primary bg-primary text-on-primary"
                      : "border-outline-variant bg-surface-container-lowest text-on-surface-variant hover:bg-surface-container-low"
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Range */}
          <div className="flex flex-col gap-3 pt-4">
            <div className="flex justify-between items-center w-full">
              <label className="text-[14px] font-medium text-on-surface">Tingkat Kepentingan</label>
              <span className="text-[14px] font-medium text-primary bg-primary-fixed px-2 py-1 rounded-md">
                {urgency === 1 || urgency === 5 ? urgencyLabels[urgency-1] : "Biasa Saja"}
              </span>
            </div>
            
            <div className="py-4 relative">
               <input
                 type="range"
                 min="1"
                 max="5"
                 value={urgency}
                 onChange={e => setUrgency(Number(e.target.value))}
                 className="w-full accent-primary h-1 bg-surface-variant rounded-full appearance-none"
                 style={{
                    WebkitAppearance: "none",
                 }}
               />
               <style dangerouslySetInnerHTML={{__html: `
                input[type=range]::-webkit-slider-thumb {
                  -webkit-appearance: none;
                  height: 24px;
                  width: 24px;
                  border-radius: 50%;
                  background: var(--color-primary);
                  cursor: pointer;
                  margin-top: -10px;
                  box-shadow: 0 1px 3px rgba(0,0,0,0.2);
                  border: 2px solid var(--color-surface);
                }
                input[type=range]::-webkit-slider-runnable-track {
                  width: 100%;
                  height: 4px;
                  cursor: pointer;
                  background: var(--color-surface-container-high);
                  border-radius: 2px;
                }
               `}} />
            </div>

            <div className="flex justify-between items-center w-full text-[12px] font-semibold text-outline">
              <span>Tidak Penting</span>
              <span>Sangat Mendesak</span>
            </div>
          </div>

          <div className="mt-8 mb-4">
            <Link to="/recommendation" className="w-full py-4 rounded-full bg-primary text-on-primary text-[14px] font-medium border border-outline-variant active:scale-[0.98] transition-transform flex items-center justify-center gap-2">
              <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 0" }}>psychology</span>
              Analisis Pembelian
            </Link>
          </div>
        </form>
      </main>
    </div>
  );
}
