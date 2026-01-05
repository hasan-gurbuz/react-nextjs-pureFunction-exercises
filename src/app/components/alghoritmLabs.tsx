'use client'; // Next.js etkileşimli bileşenler için gerekli

import React, { useState, useMemo } from 'react';
// Slayt: Bileşen bazlı mimari [cite: 12]
import { isValidSeriel, closestEnemy, getTriangleRowSum } from '@/utils/algorithms/logic';
// İlan: Zustand ile state yönetimi
import { useAlgorithmStore } from '@/store/useAlgorithmStore';

export const AlgorithmLab = () => {
  // State Yönetimi
  const [serial, setSerial] = useState("");
  const [rowNum, setRowNum] = useState(0);
  const [enemyArray, setEnemyArray]= useState([0, 0, 1, 0, 0, 2, 0, 2]);
  const { addResult, history } = useAlgorithmStore();
  

  // 1. Seri No Doğrulama - Slayt: useMemo ile performans optimizasyonu 
  const isSerialValid = useMemo(() => {
    console.log("BOOM! Ağır algoritma çalıştı!"); // Bu logu takip et
    // Slayt: Saf fonksiyon kullanımı [cite: 63]
    return isValidSeriel(serial.trim());
  }, [serial]);

  // 2. Pascal Üçgeni - Slayt: Matematiksel mantık ve verimlilik [cite: 85, 157]
  const triangleSum = useMemo(() => {
    return getTriangleRowSum(rowNum);
  }, [rowNum]);
  const enemyDist = useMemo(() => closestEnemy(enemyArray), [enemyArray]);

  // Kaydetme Fonksiyonu - İlan: Temiz ve sürdürülebilir kod
  const handleSave = (type: 'Serial' | 'Pascal', input: string, isValid: boolean) => {
    addResult({ type, input, isValid });
  };

  return (
    <> {/* Slayt: DOM'u temiz tutmak için Fragment kullanımı [cite: 122] */}
      <div className="max-w-4xl mx-auto p-6 space-y-8">
        <header className="text-center">
          <h2 className="text-3xl font-bold text-teknik-accent">Teknik Analiz Laboratuvarı</h2>
          <p className="opacity-60 text-sm mt-2">Mülakat Algoritmaları & Performans Analizi</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Seri No Bölümü - Slayt: Görsel Hiyerarşi [cite: 28] */}
          <div className="glass-card flex flex-col justify-between">
            <div>
              <h3 className="text-xl font-semibold mb-4 text-blue-400">Seri No Kontrolü</h3>
              <input 
                type="text" 
                value={serial}
                onChange={(e) => setSerial(e.target.value)}
                placeholder="Örn: 224.315.218"
                className="w-full bg-white/5 border border-white/10 p-3 rounded-lg focus:border-teknik-blue outline-none transition-all"
              />
              <div className="mt-4 p-3 rounded bg-black/20">
                <p className={isSerialValid ? 'text-green-400' : 'text-red-400'}>
                  Durum: {isSerialValid ? '✅ Geçerli' : '❌ Geçersiz'}
                </p>
                <p className="text-[10px] opacity-40 mt-1 font-mono">Karmaşıklık: O(1) [cite: 156]</p>
              </div>
            </div>
            <button 
              onClick={() => handleSave('Serial', serial, isSerialValid)}
              className="btn-primary mt-4"
            >
              Sonucu Kaydet
            </button>
          </div>

          {/* Pascal Bölümü - Slayt: Algoritmik Problem Çözme [cite: 78] */}
          <div className="glass-card flex flex-col justify-between">
            <div>
              <h3 className="text-xl font-semibold mb-4 text-orange-400">Pascal Satır Toplamı</h3>
              <input 
                type="number" 
                value={rowNum}
                onChange={(e) => setRowNum(Number(e.target.value))}
                className="w-full bg-white/5 border border-white/10 p-3 rounded-lg focus:border-teknik-blue outline-none transition-all"
              />
              <div className="mt-4 p-3 rounded bg-black/20">
                <p className="text-blue-300">Toplam: {triangleSum}</p>
                <p className="text-[10px] opacity-40 mt-1 font-mono">Karmaşıklık: O(1) (Formül: 2^n) [cite: 157]</p>
              </div>
            </div>
            <button 
              onClick={() => handleSave('Pascal', rowNum.toString(), true)}
              className="btn-primary mt-4"
            >
              Sonucu Kaydet
            </button>
          </div>
          <div className="glass-card col-span-1 md:col-span-2">
  <h3 className="text-xl font-semibold mb-4 text-red-400">En Yakın Düşman Radarı</h3>
  
  <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
    {enemyArray.map((item, index) => (
      <button
        key={index} // Slayt: Liste render'da key zorunluluğu [cite: 116, 129]
        onClick={() => {
          const newArr = [...enemyArray];
          newArr[index] = (newArr[index] + 1) % 3; // 0->1->2 döngüsü
          setEnemyArray(newArr);
        }}
        className={`w-10 h-10 rounded flex items-center justify-center transition-all ${
          item === 1 ? 'bg-blue-600 animate-pulse' : 
          item === 2 ? 'bg-red-600' : 'bg-white/10'
        }`}
      >
        {item === 1 ? '🚀' : item === 2 ? '👾' : ''}
      </button>
    ))}
  </div>

  <div className="p-3 rounded bg-black/20 flex justify-between items-center">
    <span>En Yakın Tehdit Mesafesi: <b className="text-red-400">{enemyDist} birim</b></span>
    <span className="text-[10px] opacity-40 font-mono">Verimlilik: O(n) [cite: 154]</span>
  </div>
  
  <p className="text-[10px] mt-2 opacity-30 italic">
    *Kutulara tıklayarak (0: Boş, 1: Sen, 2: Düşman) konumlarını değiştirebilirsin.
  </p>
</div>
        </div>

        {/* Geçmiş Listesi - Slayt: Verimli Render için Key kullanımı [cite: 116, 117] */}
        <div className="glass-card">
          <h3 className="text-xl font-semibold mb-4 opacity-80">İşlem Geçmişi (Zustand Store)</h3>
          <ul className="space-y-2 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
            {history.map((item) => (
              <li 
                key={item.id} // Slayt: Verimli render için benzersiz 'key' [cite: 135]
                className="flex justify-between items-center p-3 bg-white/5 rounded-md border-l-4 border-teknik-blue"
              >
                <div>
                  <span className="text-xs opacity-40 block">{item.type} Analysis</span>
                  <span className="font-mono">{item.input}</span>
                </div>
                <span className={item.isValid ? 'text-green-400' : 'text-red-400'}>
                  {item.isValid ? 'BAŞARILI' : 'HATALI'}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
};