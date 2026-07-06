/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { PCPart } from '../types';
import { sfx } from '../lib/sound';
import { Library, Search, Cpu, Check, HelpCircle, Server } from 'lucide-react';

interface ComponentsLibraryProps {
  partsList: PCPart[];
}

export default function ComponentsLibrary({ partsList }: ComponentsLibraryProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPart, setSelectedPart] = useState<PCPart | null>(partsList[0] || null);

  const filteredParts = partsList.filter((part) =>
    part.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    part.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSelectPart = (part: PCPart) => {
    sfx.playClick();
    setSelectedPart(part);
  };

  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6 shadow-2xl" id="library-container">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between border-b border-zinc-900 pb-4 mb-6">
        <div>
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <Library className="h-5 w-5 text-indigo-400" />
            Thư Viện Tra Cứu Linh Kiện Phần Cứng
          </h3>
          <p className="text-xs text-zinc-400">
            Khám phá chi tiết cơ chế hoạt động, nhiệm vụ và thông số kỹ thuật của từng cấu phần trong PC
          </p>
        </div>

        {/* Search bar */}
        <div className="relative max-w-sm w-full">
          <Search className="absolute left-3.5 top-3 h-4 w-4 text-zinc-500" />
          <input
            type="text"
            placeholder="Tìm kiếm linh kiện..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full rounded-xl border border-zinc-850 bg-zinc-900/40 pl-10 pr-4 py-2.5 text-xs font-semibold text-white placeholder-zinc-500 focus:border-indigo-500 focus:outline-none transition-all"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Side: Interactive Parts List (5 cols) */}
        <div className="lg:col-span-5 space-y-2 max-h-[450px] overflow-y-auto pr-1">
          {filteredParts.length > 0 ? (
            filteredParts.map((part) => {
              const isSelected = selectedPart?.id === part.id;
              return (
                <div
                  key={part.id}
                  onClick={() => handleSelectPart(part)}
                  className={`p-3.5 rounded-xl border cursor-pointer transition-all flex items-center justify-between ${
                    isSelected
                      ? 'bg-indigo-600/10 border-indigo-500 shadow-md shadow-indigo-600/5'
                      : 'bg-zinc-900/30 border-zinc-850 hover:border-zinc-700 hover:bg-zinc-900/50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`h-8 w-8 rounded-lg flex items-center justify-center ${isSelected ? 'bg-indigo-500/20 text-indigo-400' : 'bg-zinc-800 text-zinc-400'}`}>
                      <Cpu className="h-4.5 w-4.5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white">{part.name}</h4>
                      <span className="text-[9px] uppercase font-bold tracking-wider text-zinc-500">
                        {part.category}
                      </span>
                    </div>
                  </div>
                  {isSelected && (
                    <span className="h-1.5 w-1.5 rounded-full bg-indigo-500 animate-ping" />
                  )}
                </div>
              );
            })
          ) : (
            <p className="text-zinc-500 text-xs italic p-4 text-center">Không tìm thấy linh kiện phù hợp</p>
          )}
        </div>

        {/* Right Side: Detailed Knowledge Panel (7 cols) */}
        <div className="lg:col-span-7">
          {selectedPart ? (
            <div className="rounded-2xl border border-zinc-850 bg-zinc-900/20 p-6 space-y-5">
              <div>
                <span className="text-[10px] uppercase font-extrabold tracking-widest text-indigo-400">
                  {selectedPart.category}
                </span>
                <h3 className="text-xl font-bold text-white mt-1">
                  {selectedPart.name}
                </h3>
              </div>

              {/* Specs Badge list */}
              <div className="bg-zinc-950 rounded-xl border border-zinc-850 p-4 space-y-2">
                <span className="text-[9px] uppercase font-bold text-zinc-500 tracking-wider">Thông số kỹ thuật tiêu biểu</span>
                <p className="text-sm font-mono text-indigo-300 font-semibold">{selectedPart.specification}</p>
              </div>

              {/* Educational Description */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-wider flex items-center gap-1.5">
                  <HelpCircle className="h-4 w-4 text-indigo-400" />
                  VAI TRÒ VÀ NGUYÊN LÝ HOẠT ĐỘNG
                </h4>
                <p className="text-xs text-zinc-300 leading-relaxed">
                  {selectedPart.description}
                </p>
              </div>

              {/* Pro hardware-tips */}
              <div className="border-t border-zinc-900 pt-4 flex items-start gap-3 text-xs text-zinc-400 leading-relaxed bg-indigo-950/5 p-3 rounded-xl border border-indigo-500/10">
                <Server className="h-5 w-5 text-indigo-400 flex-shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-indigo-400 block mb-0.5">Lời khuyên của chuyên gia:</span>
                  {selectedPart.id === 'cpu' && 'Khi lắp đặt CPU, phải hạ nhẹ tay theo phương thẳng đứng. Tuyệt đối không cọ xát hoặc gạt mạnh làm cong chân socket mạ vàng trên mainboard.'}
                  {selectedPart.id === 'thermal_paste' && 'Chỉ thoa một lượng keo bằng hạt đậu. Quá nhiều keo sẽ bị tràn ra rìa bo mạch gây mất thẩm mỹ hoặc chập điện, quá ít keo sẽ tạo bọt khí cản trở tản nhiệt.'}
                  {selectedPart.id === 'ram_1' && 'Nên sử dụng chế độ kênh đôi bằng cách cắm đúng vị trí khe theo chỉ dẫn trên mainboard (thường là khe 2 và 4) để nhân đôi băng thông truyền tải dữ liệu.'}
                  {selectedPart.id === 'psu' && 'Hãy luôn ưu tiên các bộ nguồn có chứng nhận 80 Plus và chọn công suất dư từ 150W-200W so với mức tiêu thụ tối đa của linh kiện để nguồn chạy mát và bền.'}
                  {selectedPart.id === 'gpu' && 'Card đồ họa rời tỏa rất nhiều nhiệt khi xử lý game nặng. Cần đảm bảo luồng không khí (airflow) trong case lưu thông tốt từ trước ra sau để giải nhiệt hiệu quả.'}
                  {selectedPart.id === 'hdd' && 'Ổ đĩa cứng HDD sử dụng đĩa cơ học nên rất nhạy cảm với rung lắc mạnh khi đang hoạt động. Hãy bắt chặt cả 4 con vít ở sườn để triệt tiêu chấn động.'}
                  {!['cpu', 'thermal_paste', 'ram_1', 'psu', 'gpu', 'hdd'].includes(selectedPart.id) && 'Lắp ráp tuần tự, đi dây cáp gọn gàng bằng dây rút để tránh vướng cánh quạt tản nhiệt, tăng thẩm mỹ và tối ưu lượng khí làm mát vỏ case.'}
                </div>
              </div>
            </div>
          ) : (
            <div className="h-full flex items-center justify-center border border-dashed border-zinc-800 rounded-2xl p-8">
              <p className="text-zinc-500 text-xs italic">Hãy chọn linh kiện bên trái để xem thông tin chi tiết</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
