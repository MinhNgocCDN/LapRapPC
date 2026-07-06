/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AssemblyStep, PCPart, QuizQuestion, FreeBuildComponent } from '../types';

export const TUTORIAL_MODULES = [
  { id: 'motherboard', name: 'Bo mạch chủ (Mainboard)', desc: 'Chuẩn bị bo mạch, lắp đặt CPU, Keo tản nhiệt, Quạt làm mát và RAM.' },
  { id: 'psu_case', name: 'Nguồn & Thùng máy (PSU & Case)', desc: 'Lắp đặt Bộ nguồn (PSU) và đưa bo mạch chủ vào trong thùng máy.' },
  { id: 'adapters', name: 'Thẻ mở rộng (Adapters)', desc: 'Lắp đặt Card đồ họa rời (GPU) và Card mạng không dây (Wi-Fi).' },
  { id: 'drives', name: 'Ổ đĩa lưu trữ (Drives)', desc: 'Lắp đặt ổ đĩa cứng (HDD / SSD) vào khoang chứa ổ đĩa.' },
  { id: 'internal_cables', name: 'Dây cáp bên trong (Cables)', desc: 'Cắm cáp nguồn ATX, cáp CPU, cáp cấp nguồn cho ổ cứng và cáp dữ liệu SATA.' },
  { id: 'external_cables', name: 'Cáp bên ngoài & Hoàn thiện', desc: 'Đóng nắp hông case, cắm cáp màn hình, chuột, bàn phím, anten và dây nguồn.' },
] as const;

export const INITIAL_STEPS: AssemblyStep[] = [
  // Module: Motherboard
  {
    id: 'cpu_install',
    title: 'Đặt CPU vào socket',
    module: 'motherboard',
    description: 'Căn chỉnh CPU sao cho góc có hình tam giác vàng nhỏ trùng khớp với góc tam giác của socket trên bo mạch chủ. Đặt nhẹ nhàng xuống để tránh làm cong chân pin.',
    hint: 'Xoay CPU cho góc tam giác vàng nằm ở phía góc dưới bên trái (Góc hướng 180 độ) để khớp socket.',
    partId: 'cpu',
    requiredRotation: 180,
    completed: false,
  },
  {
    id: 'cpu_lock',
    title: 'Khóa nắp đậy CPU',
    module: 'motherboard',
    description: 'Hạ nắp đậy socket bảo vệ CPU xuống, sau đó gạt cần khóa (Load Lever) xuống dưới và cài vào móc khóa để cố định CPU chắc chắn.',
    hint: 'Nhấp trực tiếp vào cần khóa tải (Load Lever) màu bạc để hạ nắp khóa CPU.',
    partId: 'cpu_lock',
    completed: false,
  },
  {
    id: 'thermal_paste',
    title: 'Thoa keo tản nhiệt',
    module: 'motherboard',
    description: 'Bơm một lượng nhỏ keo tản nhiệt (bằng hạt đậu) lên chính giữa bề mặt vỏ kim loại (IHS) của CPU. Keo tản nhiệt giúp truyền nhiệt tốt hơn từ CPU sang phiến tản nhiệt.',
    hint: 'Click vào ống keo tản nhiệt xám để bơm keo lên bề mặt CPU.',
    partId: 'thermal_paste',
    completed: false,
  },
  {
    id: 'cpu_fan_install',
    title: 'Lắp bộ quạt tản nhiệt CPU',
    module: 'motherboard',
    description: 'Đặt bộ tản nhiệt (Cooler) khớp với 4 lỗ bắt vít xung quanh socket của bo mạch chủ, sau đó ấn 4 chốt khóa xuống để gắn chặt tản nhiệt.',
    hint: 'Đặt khối tản nhiệt đè lên CPU và click vào các chốt chân quạt để khóa chặt.',
    partId: 'cpu_fan',
    completed: false,
  },
  {
    id: 'cpu_fan_wire',
    title: 'Cắm nguồn quạt CPU (CPU_FAN)',
    module: 'motherboard',
    description: 'Cắm giắc cấp nguồn 4-pin của quạt tản nhiệt vào đầu cắm ký hiệu CPU_FAN trên bo mạch chủ để nhận nguồn điện điều tốc PWM.',
    hint: 'Xoay đầu giắc cắm khớp với gờ nhựa trên mainboard rồi ấn xuống cổng cắm.',
    partId: 'cpu_fan_wire',
    requiredRotation: 0,
    completed: false,
  },
  {
    id: 'ram_1_install',
    title: 'Lắp đặt thanh RAM thứ 1',
    module: 'motherboard',
    description: 'Mở hai lẫy khóa ở đầu khe cắm RAM. Căn chỉnh khía chữ U ở chân RAM trùng khớp với gờ phân tách trong khe RAM. Ấn mạnh hai đầu cho đến khi nghe tiếng "Click" và lẫy tự đóng lại.',
    hint: 'Xoay thanh RAM sao cho khía chữ U lệch về bên phải (hướng 180 độ) để khớp với rãnh của khe cắm.',
    partId: 'ram_1',
    requiredRotation: 180,
    completed: false,
  },
  {
    id: 'ram_2_install',
    title: 'Lắp đặt thanh RAM thứ 2',
    module: 'motherboard',
    description: 'Lắp thanh RAM thứ 2 vào khe cắm còn lại (thường cách 1 khe để chạy chế độ Kênh đôi - Dual Channel tối ưu hiệu năng).',
    hint: 'Xoay thanh RAM trùng hướng với thanh 1 (khía chữ U hướng 180 độ) rồi lắp vào khe.',
    partId: 'ram_2',
    requiredRotation: 180,
    completed: false,
  },

  // Module: PSU & Case
  {
    id: 'psu_install',
    title: 'Lắp Bộ nguồn (PSU) vào thùng máy',
    module: 'psu_case',
    description: 'Đưa bộ nguồn (Power Supply Unit) vào đúng vị trí lắp đặt phía sau thùng máy (thường ở đáy hoặc đỉnh). Cần xoay đúng hướng sao cho quạt hút gió quay ra ngoài hoặc hướng xuống dưới lấy gió mát.',
    hint: 'Xoay bộ nguồn sao cho dây cáp hướng vào bên trong thùng máy và cổng cắm điện xoay ra mặt sau (hướng 270 độ).',
    partId: 'psu',
    requiredRotation: 270,
    completed: false,
  },
  {
    id: 'psu_screws',
    title: 'Bắt vít cố định bộ nguồn',
    module: 'psu_case',
    description: 'Sử dụng tua vít bắt 4 con ốc chuyên dụng (vít lục giác thô) từ phía sau thùng máy vào các lỗ ren trên bộ nguồn để cố định nó chắc chắn.',
    hint: 'Click vào các vị trí ốc ở 4 góc nguồn để vặn chặt.',
    partId: 'psu_screws',
    completed: false,
  },
  {
    id: 'motherboard_case_install',
    title: 'Lắp Bo mạch chủ vào Thùng máy',
    module: 'psu_case',
    description: 'Đặt bo mạch chủ nhẹ nhàng vào trong thùng máy. Phải đảm bảo các cổng kết nối ngoại vi ở phía sau (I/O Shield) khớp hoàn toàn với tấm che I/O trên vỏ case.',
    hint: 'Xoay mainboard sao cho các cổng kết nối I/O nằm ở phía sau bên trái của vỏ case (hướng 90 độ).',
    partId: 'motherboard_case',
    requiredRotation: 90,
    completed: false,
  },
  {
    id: 'motherboard_screws',
    title: 'Bắt vít cố định Bo mạch chủ',
    module: 'psu_case',
    description: 'Sử dụng tua vít để bắt các vít nhỏ vào các lỗ đồng đệm (Standoffs) đã được vặn sẵn trên xương case để giữ chặt mainboard, tránh chạm mạch điện.',
    hint: 'Bắt 6-9 con vít tại các vị trí lỗ đệm xung quanh bo mạch chủ.',
    partId: 'motherboard_screws',
    completed: false,
  },

  // Module: Adapters
  {
    id: 'gpu_install',
    title: 'Lắp Card màn hình rời (GPU / VGA)',
    module: 'adapters',
    description: 'Cắm Card màn hình vào khe PCI Express x16 dài nhất, nằm gần CPU nhất trên mainboard để đạt băng thông cao nhất.',
    hint: 'Đặt Card song song với khe PCIe x16 và nhấn mạnh xuống.',
    partId: 'gpu',
    completed: false,
  },
  {
    id: 'gpu_screws',
    title: 'Bắt vít cố định Card màn hình',
    module: 'adapters',
    description: 'Vặn vít giữ thanh kim loại phía đuôi card vào khe chắn PCI của thùng máy để card không bị xệ hoặc xê dịch khi cắm dây màn hình.',
    hint: 'Click vào vít giữ khe chắn sườn case để cố định card màn hình.',
    partId: 'gpu_screws',
    completed: false,
  },
  {
    id: 'wifi_card_install',
    title: 'Lắp Card mạng không dây (Wi-Fi NIC)',
    module: 'adapters',
    description: 'Lắp card mạng không dây Wi-Fi vào khe cắm nhỏ PCIe x1 phía dưới bo mạch chủ.',
    hint: 'Nhấn card mạng Wi-Fi PCIe x1 vào khe cắm tương ứng.',
    partId: 'wifi_card',
    completed: false,
  },
  {
    id: 'wifi_card_screws',
    title: 'Bắt vít cố định Card mạng Wi-Fi',
    module: 'adapters',
    description: 'Cố định thanh chắn của Card Wi-Fi vào sườn case bằng một ốc vít nhỏ.',
    hint: 'Click vào vít gắn card Wi-Fi để hoàn thành bắt ốc.',
    partId: 'wifi_card_screws',
    completed: false,
  },

  // Module: Drives
  {
    id: 'hdd_install',
    title: 'Lắp Ổ cứng HDD / SSD',
    module: 'drives',
    description: 'Trượt ổ cứng HDD (kích thước 3.5 inch) hoặc SSD SATA (2.5 inch) vào khoang đĩa tương ứng bên trong thùng máy từ phía trong.',
    hint: 'Xoay ổ cứng sao cho các cổng kết nối dây cáp hướng vào phía trong bo mạch chủ (hướng 0 độ) rồi đẩy vào khe.',
    partId: 'hdd',
    requiredRotation: 0,
    completed: false,
  },
  {
    id: 'hdd_screws',
    title: 'Bắt vít cố định ổ cứng',
    module: 'drives',
    description: 'Bắt 4 con vít (2 con mỗi bên hông của khoang chứa ổ đĩa) để triệt tiêu độ rung của ổ cứng khi đĩa quay ở tốc độ cao.',
    hint: 'Vặn 4 ốc vít cố định ở cả 2 mặt sườn để giữ ổ cứng không bị lỏng.',
    partId: 'hdd_screws',
    completed: false,
  },

  // Module: Internal Cables
  {
    id: 'power_24pin',
    title: 'Cắm cáp nguồn chính 24-Pin ATX',
    module: 'internal_cables',
    description: 'Cắm đầu cáp nguồn 24 chân (24-pin ATX) lớn nhất từ bộ nguồn vào cổng tương ứng trên bo mạch chủ để cấp điện cho chipset, RAM và các khe cắm mở rộng.',
    hint: 'Xoay giắc cắm 24 chân khớp với khớp lẫy nhựa trên cổng mainboard (hướng 0 độ) rồi cắm xuống.',
    partId: 'cable_24pin',
    requiredRotation: 0,
    completed: false,
  },
  {
    id: 'power_8pin_cpu',
    title: 'Cắm cáp nguồn phụ CPU 8-Pin',
    module: 'internal_cables',
    description: 'Cắm đầu cáp nguồn 4-pin hoặc 8-pin (EPS 12V) từ nguồn điện vào cổng cấp nguồn riêng cho vi xử lý CPU ở góc trên cùng của bo mạch chủ.',
    hint: 'Xoay giắc cắm sao cho chốt khóa khớp với mặt ngoài cổng (hướng 90 độ) và cắm vào.',
    partId: 'cable_8pin',
    requiredRotation: 90,
    completed: false,
  },
  {
    id: 'power_sata_hdd',
    title: 'Cắm cáp nguồn SATA cho Ổ cứng',
    module: 'internal_cables',
    description: 'Cắm đầu cáp nguồn dẹt dẹt chữ L (SATA Power Cable) từ bộ nguồn vào cổng nguồn trên ổ đĩa cứng HDD/SSD.',
    hint: 'Căn chỉnh khớp chữ L dẹt của cáp nguồn SATA rồi cắm vào ổ cứng.',
    partId: 'cable_sata_power',
    completed: false,
  },
  {
    id: 'sata_cable_motherboard',
    title: 'Cắm cáp truyền dữ liệu SATA vào Bo mạch chủ',
    module: 'internal_cables',
    description: 'Cắm một đầu cáp dữ liệu SATA (thường màu đỏ hoặc đen, dẹt) vào cổng SATA trên bo mạch chủ (thường ký hiệu SATA_0 hoặc SATA_1).',
    hint: 'Xoay giắc cắm SATA đúng góc rồi cắm vào chân SATA trên mainboard.',
    partId: 'cable_sata_data_mb',
    completed: false,
  },
  {
    id: 'sata_cable_hdd',
    title: 'Kết nối cáp dữ liệu SATA vào Ổ cứng',
    module: 'internal_cables',
    description: 'Cắm đầu còn lại của cáp truyền dữ liệu SATA vào cổng dữ liệu dẹt nhỏ nằm sát cổng nguồn trên ổ đĩa cứng HDD / SSD.',
    hint: 'Cắm đầu cáp dữ liệu dẹt vào ổ cứng để hoàn thành luồng truyền tải dữ liệu.',
    partId: 'cable_sata_data_hdd',
    completed: false,
  },

  // Module: External Cables
  {
    id: 'side_panels',
    title: 'Lắp nắp bảo vệ hông vỏ máy',
    module: 'external_cables',
    description: 'Sau khi hoàn tất kết nối linh kiện và đi dây gọn gàng bên trong, đẩy nắp hông (bằng kính hoặc kim loại) vào đúng khớp sườn thùng máy rồi vặn vít giữ.',
    hint: 'Đặt nắp che hông vào thùng máy và vặn chặt ốc ở phía sau vỏ máy.',
    partId: 'side_panels',
    completed: false,
  },
  {
    id: 'external_monitor',
    title: 'Cắm cáp kết nối Màn hình',
    module: 'external_cables',
    description: 'Cắm giắc màn hình (HDMI hoặc DisplayPort) vào cổng xuất hình ở phía sau. Chú ý: Vì máy có Card đồ họa rời (GPU), bạn PHẢI cắm cáp màn hình vào cổng của GPU (phần bên dưới) thay vì cổng trên mainboard để sử dụng tối đa sức mạnh đồ họa!',
    hint: 'Xoay cáp HDMI/DP đúng chiều rồi cắm vào cổng xuất hình trên Card màn hình rời.',
    partId: 'ext_monitor',
    requiredRotation: 180,
    completed: false,
  },
  {
    id: 'external_keyboard',
    title: 'Cắm cáp Bàn phím USB',
    module: 'external_cables',
    description: 'Cắm giắc USB của bàn phím vào một trong các cổng USB khả dụng phía sau máy tính.',
    hint: 'Đưa đầu cắm USB lại gần cổng rồi cắm chặt.',
    partId: 'ext_keyboard',
    completed: false,
  },
  {
    id: 'external_mouse',
    title: 'Cắm cáp Chuột USB',
    module: 'external_cables',
    description: 'Cắm giắc USB của chuột vào một cổng USB trống cạnh cổng bàn phím.',
    hint: 'Đưa cổng USB chuột vào và kết nối.',
    partId: 'ext_mouse',
    completed: false,
  },
  {
    id: 'external_ethernet',
    title: 'Kết nối cáp mạng Ethernet (RJ45)',
    module: 'external_cables',
    description: 'Cắm dây cáp mạng LAN vào cổng RJ-45 trên bo mạch chủ để đảm bảo kết nối mạng internet tốc độ cao và ổn định.',
    hint: 'Xoay đầu bấm mạng RJ45 sao cho lẫy nhựa hướng về cổng cắm tương thích.',
    partId: 'ext_ethernet',
    completed: false,
  },
  {
    id: 'external_wifi_antenna',
    title: 'Vặn Anten thu sóng Wi-Fi',
    module: 'external_cables',
    description: 'Xoáy 1 hoặc 2 chiếc anten râu đi kèm vào cổng đồng ren tròn phía sau Card Wi-Fi để tăng cường khả năng thu phát sóng không dây.',
    hint: 'Click xoáy chân ren đồng để anten gắn chặt vào card mạng.',
    partId: 'ext_wifi',
    completed: false,
  },
  {
    id: 'external_power_cord',
    title: 'Cắm dây cáp nguồn điện chính',
    module: 'external_cables',
    description: 'Bước cuối cùng! Cắm đầu dây nguồn 3 chấu (Power Cord) vào cổng cắm chính trên bộ nguồn máy tính (PSU) và đầu kia cắm vào ổ điện sinh hoạt.',
    hint: 'Xoay dây nguồn 3 chấu sao cho chân dẹt hướng lên trên (hướng 0 độ) rồi cắm chặt vào nguồn.',
    partId: 'ext_power',
    requiredRotation: 0,
    completed: false,
  },
];

export const PC_PARTS_INFO: PCPart[] = [
  {
    id: 'cpu',
    name: 'Bộ xử lý trung tâm (CPU)',
    category: 'Xử lý dữ liệu',
    description: 'CPU (Central Processing Unit) là bộ não của máy tính, đảm nhiệm chức năng xử lý các dữ liệu và thuật toán số học của hệ điều hành và phần mềm.',
    specification: 'Intel Core i5-13400 (10 Cores, 16 Threads, LGA1700)',
    imageSvg: 'cpu'
  },
  {
    id: 'thermal_paste',
    name: 'Keo tản nhiệt (Thermal Paste)',
    category: 'Làm mát',
    description: 'Keo tản nhiệt lấp đầy khoảng hở vi mô không phẳng giữa bề mặt nắp CPU và đáy phiến tản nhiệt, giúp giải phóng bọt khí cản nhiệt, tăng hiệu quả làm mát tối đa.',
    specification: 'Arctic MX-4 (Độ dẫn nhiệt 8.5 W/mK)',
    imageSvg: 'paste'
  },
  {
    id: 'cpu_fan',
    name: 'Quạt tản nhiệt CPU (CPU Cooler)',
    category: 'Làm mát',
    description: 'Dẫn nhiệt tỏa ra từ CPU thông qua các ống đồng dẫn nhiệt lên tháp lá nhôm, từ đó cánh quạt quay thổi luồng gió mát cuốn nhiệt năng thoát ra bên ngoài vỏ case.',
    specification: 'Tháp tản nhiệt khí đơn (Tốc độ quạt tối đa 1500 RPM, RGB)',
    imageSvg: 'fan'
  },
  {
    id: 'ram_1',
    name: 'Bộ nhớ RAM (Thanh 1)',
    category: 'Bộ nhớ tạm',
    description: 'RAM (Random Access Memory) là bộ nhớ truy xuất ngẫu nhiên tốc độ cực cao, lưu trữ dữ liệu tạm thời mà hệ thống và ứng dụng đang xử lý để CPU truy cập nhanh.',
    specification: 'Kingston Fury Beast 8GB DDR4 Bus 3200MHz',
    imageSvg: 'ram'
  },
  {
    id: 'ram_2',
    name: 'Bộ nhớ RAM (Thanh 2)',
    category: 'Bộ nhớ tạm',
    description: 'Lắp thêm thanh RAM thứ hai đồng dung lượng và tốc độ để bo mạch kích hoạt băng thông Kênh đôi (Dual Channel), tăng gấp đôi tốc độ giao tiếp bộ nhớ.',
    specification: 'Kingston Fury Beast 8GB DDR4 Bus 3200MHz',
    imageSvg: 'ram'
  },
  {
    id: 'psu',
    name: 'Bộ nguồn máy tính (PSU)',
    category: 'Cấp điện',
    description: 'Bộ nguồn (Power Supply Unit) nhận dòng điện xoay chiều (AC 220V) từ ổ cắm hạ áp và nắn dòng thành dòng điện một chiều cực kỳ ổn định (DC 12V, 5V, 3.3V) để nuôi toàn bộ linh kiện.',
    specification: 'Corsair CV650 - 650 Watts, Đạt chuẩn 80 Plus Bronze',
    imageSvg: 'psu'
  },
  {
    id: 'motherboard_case',
    name: 'Bo mạch chủ (Motherboard)',
    category: 'Bản mạch nền',
    description: 'Mainboard là "xương sống" liên kết toàn bộ linh kiện phần cứng vật lý lại với nhau. Nó chứa các đường mạch điện giao tiếp, khe cắm PCIe, khe RAM, tụ điện và chip bán dẫn điều khiển.',
    specification: 'ASUS PRIME B760M-A Wifi DDR4 (Micro-ATX, Socket LGA1700)',
    imageSvg: 'motherboard'
  },
  {
    id: 'gpu',
    name: 'Card màn hình rời (GPU / VGA)',
    category: 'Đồ họa',
    description: 'Xử lý các thuật toán dựng hình ảnh 3D phức tạp, kết xuất đồ họa game, xử lý video nặng và truyền tải hình ảnh hiển thị mượt mà lên màn hình máy tính.',
    specification: 'NVIDIA GeForce RTX 3060 12GB GDDR6 Dual Fan',
    imageSvg: 'gpu'
  },
  {
    id: 'wifi_card',
    name: 'Card mạng Wifi (Wireless NIC)',
    category: 'Kết nối mạng',
    description: 'Card cắm mở rộng qua khe PCIe cho phép máy tính thu phát sóng Wi-Fi không dây chuẩn AC/AX và kết nối các thiết bị ngoại vi qua sóng Bluetooth không dây.',
    specification: 'TP-Link Archer TX55E Wi-Fi 6 + Bluetooth 5.2 PCIe',
    imageSvg: 'wifi'
  },
  {
    id: 'hdd',
    name: 'Ổ đĩa cứng (HDD / SSD)',
    category: 'Lưu trữ lâu dài',
    description: 'Ổ đĩa cứng lưu trữ hệ điều hành, cài đặt trò chơi, phần mềm và toàn bộ tài liệu cá nhân của người dùng. Dữ liệu sẽ không bị mất đi khi tắt máy.',
    specification: 'Seagate Barracuda 1TB HDD 7200RPM SATA3',
    imageSvg: 'hdd'
  }
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: 'Khi lắp ráp CPU vào socket của bo mạch chủ, điểm mốc nào trên CPU giúp xác định đúng chiều lắp đặt?',
    options: [
      'Khía khuyết tròn trên các cạnh của miếng tản nhiệt CPU.',
      'Một hình tam giác màu vàng (hoặc chấm vàng) nhỏ ở một góc của CPU.',
      'Dòng mã vạch in ở mặt lưng CPU.',
      'Độ dày của miếng tản nhiệt đồng bọc trên CPU.'
    ],
    correctAnswerIndex: 1,
    explanation: 'Một hình tam giác màu vàng/được khắc ở một góc của CPU cần phải khớp đúng góc tam giác tương ứng ở góc khung che socket trên bo mạch chủ. Đây là ký hiệu chống cắm ngược chuẩn công nghiệp.'
  },
  {
    id: 2,
    question: 'Keo tản nhiệt (Thermal Paste) có tác dụng gì chính trong máy tính?',
    options: [
      'Gắn keo dính chặt khối tản nhiệt vào CPU để không bị rơi ra.',
      'Làm giảm ma sát khi cánh quạt tản nhiệt CPU quay ở tốc độ cao.',
      'Lấp đầy các khoảng hở vi mô chứa không khí giữa bề mặt CPU và phiến tản nhiệt, giúp dẫn nhiệt hiệu quả.',
      'Làm sạch bụi bẩn bám dính lâu ngày xung quanh khe cắm socket CPU.'
    ],
    correctAnswerIndex: 2,
    explanation: 'Bề mặt của kim loại của CPU và phiến tản nhiệt không bao giờ phẳng hoàn hảo tuyệt đối. Sẽ có những túi khí siêu nhỏ ngăn cách cản nhiệt (vì không khí dẫn nhiệt rất kém). Keo tản nhiệt lấp đầy khoảng hở này giúp hiệu quả trao đổi nhiệt tăng vọt.'
  },
  {
    id: 3,
    question: 'Để kích hoạt chế độ bộ nhớ kênh đôi (Dual Channel) tăng tốc độ băng thông RAM, chúng ta nên làm thế nào khi lắp 2 thanh RAM trên bo mạch chủ có 4 khe?',
    options: [
      'Lắp 2 thanh RAM vào hai khe nằm ngay sát cạnh nhau (ví dụ: khe 1 và khe 2).',
      'Lắp 1 thanh RAM duy nhất dung lượng gấp đôi.',
      'Lắp 2 thanh RAM vào hai khe cắm cùng màu hoặc được chỉ định chạy song song (thường cách nhau 1 khe trống, ví dụ: khe 2 và khe 4).',
      'Cắm một thanh RAM ở mặt trước và một thanh RAM ở khe mặt sau bo mạch.'
    ],
    correctAnswerIndex: 2,
    explanation: 'Để tối ưu chế độ Dual Channel trên bo mạch chủ có 4 khe, nhà sản xuất thường tô màu cặp khe cắm giống nhau hoặc tài liệu chỉ định cắm cách khe (ưu tiên khe A2 và B2 - thường là khe số 2 và số 4 từ CPU đếm ra).'
  },
  {
    id: 4,
    question: 'Bạn cắm cáp tín hiệu màn hình HDMI vào cổng trên bo mạch chủ thay vì cổng của Card đồ họa rời (GPU). Điều gì sẽ xảy ra khi khởi động máy tính?',
    options: [
      'Máy tính bị cháy nổ bo mạch chủ do quá tải nguồn.',
      'Hệ thống sẽ chạy bình thường và đạt hiệu suất xử lý game tốt nhất.',
      'Máy có thể không hiển thị hoặc chỉ xuất hình từ đồ họa tích hợp yếu của CPU, khiến game giật lag và không tận dụng được sức mạnh của GPU rời.',
      'Dây cáp HDMI sẽ bị hỏng chân cắm do chênh lệch hiệu điện thế.'
    ],
    correctAnswerIndex: 2,
    explanation: 'Khi lắp GPU rời, ta phải cắm giắc màn hình trực tiếp vào cổng của GPU. Nếu cắm lên cổng trên bo mạch chủ (Mainboard), máy sẽ lấy đồ họa tích hợp yếu của CPU làm bộ xử lý đồ họa xuất hình chính, làm lãng phí Card đồ họa rời đắt tiền.'
  },
  {
    id: 5,
    question: 'Chuẩn nguồn chính cấp cho bo mạch chủ hiện đại ngày nay sử dụng đầu cắm (connector) bao nhiêu chân (pin)?',
    options: [
      '4-pin hoặc 8-pin',
      '20-pin + 4-pin (Tổng cộng 24-pin ATX)',
      '15-pin dẹt SATA',
      '6-pin + 2-pin PCIe'
    ],
    correctAnswerIndex: 1,
    explanation: 'Đầu cáp nguồn ATX nuôi bo mạch chủ (Motherboard) phổ biến từ chuẩn ATX 2.0 đến nay là đầu cáp 24 chân (24-pin), thường được thiết kế dạng khối ghép 20-pin + 4-pin để tương thích ngược.'
  },
  {
    id: 6,
    question: 'Khi lắp đặt ổ đĩa cứng SATA 3.5 inch, có mấy loại cáp kết nối vật lý cần gắn vào ổ đĩa để nó hoạt động?',
    options: [
      'Chỉ cần 1 sợi cáp dẹt cắm truyền dữ liệu.',
      'Gồm 2 cáp: 1 cáp nguồn từ bộ nguồn (SATA Power) và 1 cáp truyền dữ liệu dẹt nối vào bo mạch chủ (SATA Data).',
      'Gồm 3 cáp kết nối để đồng bộ xung nhịp ổ cứng.',
      'Không cần dây cáp vì ổ đĩa truyền dữ liệu qua mạng Wifi tầm gần.'
    ],
    correctAnswerIndex: 1,
    explanation: 'Ổ cứng HDD/SSD chuẩn SATA cần 2 sợi cáp kết nối: Cáp nguồn SATA dẹt dài từ bộ nguồn để cấp điện áp hoạt động, và cáp dữ liệu SATA dẹt ngắn hơn cắm sang bo mạch chủ để trao đổi tệp tin.'
  },
  {
    id: 7,
    question: 'Bộ nguồn máy tính (PSU) đạt chuẩn "80 Plus Bronze" có ý nghĩa gì?',
    options: [
      'Nguồn có tuổi thọ chính xác là 80 năm sử dụng liên tục.',
      'Nguồn hoạt động đạt hiệu suất chuyển đổi điện năng tối thiểu từ 80% trở lên ở các mức tải thiết kế, giúp tiết kiệm điện năng hao phí tỏa nhiệt.',
      'Bộ nguồn nặng đúng 80 kg vỏ bọc đồng thau siêu bền.',
      'Nguồn có khả năng lọc sạch 80% bụi bẩn lọt qua quạt làm mát.'
    ],
    correctAnswerIndex: 1,
    explanation: 'Chuẩn 80 Plus là chứng nhận hiệu suất sử dụng điện năng của bộ nguồn (chuyển đổi điện xoay chiều thành một chiều), đảm bảo hiệu năng chuyển đổi đạt trên 80% để giảm điện thất thoát biến thành nhiệt nóng tỏa ra bên ngoài.'
  }
];

export const FREE_BUILD_COMPONENTS: FreeBuildComponent[] = [
  // CPUs
  {
    id: 'cpu_i3',
    name: 'Intel Core i3-12100F',
    category: 'cpu',
    price: 2200000,
    specs: { 'Số nhân/luồng': '4 Cores / 8 Threads', 'Xung nhịp': '3.3 - 4.3 GHz', 'Socket': 'LGA1700' },
    score: 45,
    wattage: 58,
    brand: 'Intel',
    imageColor: 'bg-blue-600'
  },
  {
    id: 'cpu_r5',
    name: 'AMD Ryzen 5 5600X',
    category: 'cpu',
    price: 3600000,
    specs: { 'Số nhân/luồng': '6 Cores / 12 Threads', 'Xung nhịp': '3.7 - 4.6 GHz', 'Socket': 'AM4' },
    score: 65,
    wattage: 65,
    brand: 'AMD',
    imageColor: 'bg-orange-600'
  },
  {
    id: 'cpu_i5',
    name: 'Intel Core i5-13400F',
    category: 'cpu',
    price: 4800000,
    specs: { 'Số nhân/luồng': '10 Cores / 16 Threads', 'Xung nhịp': '2.5 - 4.6 GHz', 'Socket': 'LGA1700' },
    score: 75,
    wattage: 65,
    brand: 'Intel',
    imageColor: 'bg-blue-600'
  },
  {
    id: 'cpu_i9',
    name: 'Intel Core i9-14900K',
    category: 'cpu',
    price: 14500000,
    specs: { 'Số nhân/luồng': '24 Cores / 32 Threads', 'Xung nhịp': '3.2 - 6.0 GHz', 'Socket': 'LGA1700' },
    score: 100,
    wattage: 125,
    brand: 'Intel',
    imageColor: 'bg-blue-800'
  },

  // Motherboards
  {
    id: 'mb_h610',
    name: 'ASUS PRIME H610M-K',
    category: 'motherboard',
    price: 1800000,
    specs: { 'Chipset': 'H610', 'Hỗ trợ RAM': 'DDR4 Dual', 'Socket': 'LGA1700' },
    score: 40,
    wattage: 15,
    brand: 'ASUS',
    imageColor: 'bg-slate-700'
  },
  {
    id: 'mb_b760',
    name: 'MSI MAG B760M MORTAR',
    category: 'motherboard',
    price: 3900000,
    specs: { 'Chipset': 'B760', 'Hỗ trợ RAM': 'DDR5 Dual', 'Socket': 'LGA1700' },
    score: 75,
    wattage: 25,
    brand: 'MSI',
    imageColor: 'bg-neutral-800'
  },
  {
    id: 'mb_z790',
    name: 'ASUS ROG STRIX Z790-F GAMING',
    category: 'motherboard',
    price: 9500000,
    specs: { 'Chipset': 'Z790', 'Hỗ trợ RAM': 'DDR5 OC', 'Socket': 'LGA1700' },
    score: 95,
    wattage: 40,
    brand: 'ASUS ROG',
    imageColor: 'bg-zinc-900'
  },

  // RAMs
  {
    id: 'ram_8g',
    name: 'Kingston Fury Beast 8GB DDR4',
    category: 'ram',
    price: 550000,
    specs: { 'Dung lượng': '8 GB', 'Bus': '3200 MHz', 'Loại': 'DDR4' },
    score: 40,
    wattage: 3,
    brand: 'Kingston',
    imageColor: 'bg-slate-800'
  },
  {
    id: 'ram_16g_d4',
    name: 'Corsair Vengeance LPX 16GB (2x8GB) DDR4',
    category: 'ram',
    price: 1100000,
    specs: { 'Dung lượng': '16 GB', 'Bus': '3200 MHz', 'Loại': 'DDR4 Dual-Ch' },
    score: 70,
    wattage: 6,
    brand: 'Corsair',
    imageColor: 'bg-neutral-900'
  },
  {
    id: 'ram_32g_d5',
    name: 'G.Skill Trident Z5 RGB 32GB (2x16GB) DDR5',
    category: 'ram',
    price: 3200000,
    specs: { 'Dung lượng': '32 GB', 'Bus': '6000 MHz', 'Loại': 'DDR5 Dual-Ch' },
    score: 98,
    wattage: 8,
    brand: 'G.Skill',
    imageColor: 'bg-zinc-800'
  },

  // GPUs
  {
    id: 'gpu_gtx1650',
    name: 'ASUS Dual GTX 1650 4GB',
    category: 'gpu',
    price: 3500000,
    specs: { 'VRAM': '4GB GDDR6', 'Băng thông': '128-bit', 'Công suất đề xuất': '350W' },
    score: 35,
    wattage: 75,
    brand: 'ASUS',
    imageColor: 'bg-green-700'
  },
  {
    id: 'gpu_rtx3060',
    name: 'MSI GeForce RTX 3060 Ventus 2X 12GB',
    category: 'gpu',
    price: 7800000,
    specs: { 'VRAM': '12GB GDDR6', 'Băng thông': '192-bit', 'Công suất đề xuất': '550W' },
    score: 70,
    wattage: 170,
    brand: 'MSI',
    imageColor: 'bg-emerald-800'
  },
  {
    id: 'gpu_rtx4070',
    name: 'GIGABYTE GeForce RTX 4070 WINDFORCE 12GB',
    category: 'gpu',
    price: 17500000,
    specs: { 'VRAM': '12GB GDDR6X', 'Băng thông': '192-bit', 'Công suất đề xuất': '650W' },
    score: 88,
    wattage: 200,
    brand: 'GIGABYTE',
    imageColor: 'bg-zinc-800'
  },
  {
    id: 'gpu_rtx4090',
    name: 'ASUS ROG Strix RTX 4090 OC 24GB',
    category: 'gpu',
    price: 54900000,
    specs: { 'VRAM': '24GB GDDR6X', 'Băng thông': '384-bit', 'Công suất đề xuất': '850W' },
    score: 100,
    wattage: 450,
    brand: 'ASUS ROG',
    imageColor: 'bg-rose-950'
  },

  // Storage
  {
    id: 'store_hdd1t',
    name: 'Seagate Barracuda 1TB HDD',
    category: 'storage',
    price: 1100000,
    specs: { 'Dung lượng': '1 TB', 'Tốc độ': '7200 RPM', 'Kết nối': 'SATA 3' },
    score: 20,
    wattage: 6,
    brand: 'Seagate',
    imageColor: 'bg-teal-800'
  },
  {
    id: 'store_ssd500g',
    name: 'Kingston NV2 500GB PCIe NVMe SSD',
    category: 'storage',
    price: 980000,
    specs: { 'Dung lượng': '500 GB', 'Tốc độ đọc': '3500 MB/s', 'Chuẩn cắm': 'M.2 NVMe' },
    score: 75,
    wattage: 4,
    brand: 'Kingston',
    imageColor: 'bg-sky-900'
  },
  {
    id: 'store_ssd1t',
    name: 'Samsung 990 PRO 1TB NVMe SSD',
    category: 'storage',
    price: 2600000,
    specs: { 'Dung lượng': '1 TB', 'Tốc độ đọc': '7450 MB/s', 'Chuẩn cắm': 'M.2 NVMe' },
    score: 98,
    wattage: 5,
    brand: 'Samsung',
    imageColor: 'bg-red-950'
  },

  // Coolers
  {
    id: 'cool_stock',
    name: 'Intel Box Cooler (Kèm CPU)',
    category: 'cooler',
    price: 0,
    specs: { 'Loại': 'Tản khí Stock', 'Quạt': '80mm', 'Đèn LED': 'Không' },
    score: 35,
    wattage: 2,
    brand: 'Intel',
    imageColor: 'bg-slate-600'
  },
  {
    id: 'cool_se214',
    name: 'ID-COOLING SE-214-XT',
    category: 'cooler',
    price: 450000,
    specs: { 'Loại': 'Tản khí Tháp', 'Quạt': '120mm ARGB', 'TDP tối đa': '180W' },
    score: 65,
    wattage: 4,
    brand: 'ID-COOLING',
    imageColor: 'bg-indigo-800'
  },
  {
    id: 'cool_aio240',
    name: 'Corsair H100x RGB Elite 240mm AIO',
    category: 'cooler',
    price: 2400000,
    specs: { 'Loại': 'Tản nhiệt nước AIO', 'Két nước': '240mm', 'Bơm': 'Siêu êm ARGB' },
    score: 95,
    wattage: 12,
    brand: 'Corsair',
    imageColor: 'bg-slate-900'
  },

  // PSUs
  {
    id: 'psu_450',
    name: 'Aigo VK550 500W',
    category: 'psu',
    price: 550000,
    specs: { 'Công suất': '500 W', 'Hiệu suất': 'Standard', 'Hệ cáp': 'Liền dây' },
    score: 40,
    wattage: 0, // PSU output
    brand: 'Aigo',
    imageColor: 'bg-neutral-700'
  },
  {
    id: 'psu_650',
    name: 'Corsair CV650 650W',
    category: 'psu',
    price: 1350000,
    specs: { 'Công suất': '650 W', 'Hiệu suất': '80 Plus Bronze', 'Hệ cáp': 'Liền dây' },
    score: 75,
    wattage: 0,
    brand: 'Corsair',
    imageColor: 'bg-neutral-800'
  },
  {
    id: 'psu_850',
    name: 'Asus TUF Gaming 850W Gold',
    category: 'psu',
    price: 3300000,
    specs: { 'Công suất': '850 W', 'Hiệu suất': '80 Plus Gold', 'Hệ cáp': 'Full-Modular' },
    score: 95,
    wattage: 0,
    brand: 'ASUS TUF',
    imageColor: 'bg-zinc-900'
  },

  // Cases
  {
    id: 'case_basic',
    name: 'Xigmatek XA-20 Văn Phòng',
    category: 'case',
    price: 350000,
    specs: { 'Kích thước': 'Mid Tower', 'Chất liệu': 'Thép mỏng', 'Fan đi kèm': 'Không' },
    score: 35,
    wattage: 0,
    brand: 'Xigmatek',
    imageColor: 'bg-neutral-600'
  },
  {
    id: 'case_gaming',
    name: 'Xigmatek NYX Premium 3 Fan RGB',
    category: 'case',
    price: 850000,
    specs: { 'Kích thước': 'Micro-ATX', 'Hông': 'Kính cường lực', 'Fan đi kèm': '3 Fan RGB' },
    score: 70,
    wattage: 5,
    brand: 'Xigmatek',
    imageColor: 'bg-slate-900'
  },
  {
    id: 'case_rog',
    name: 'ASUS ROG Strix Helios Metal Edition',
    category: 'case',
    price: 7900000,
    specs: { 'Kích thước': 'Full Tower', 'Kính cường lực': '3 mặt', 'LED': 'Aura Sync RGB' },
    score: 98,
    wattage: 8,
    brand: 'ASUS ROG',
    imageColor: 'bg-zinc-900'
  }
];
