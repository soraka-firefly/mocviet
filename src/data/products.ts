import { IMAGES } from './images';

export type ProductCategory = 'all' | 'que' | 'hoi' | 'tieu' | 'nghe-gung';

export interface LabGauge {
  label: string;
  valueText: string;
  percentage: number;
  tone: 'primary' | 'secondary';
  note: string;
}

export interface TechSpecRow {
  parameter: string;
  result: string;
  method: string;
  tone?: 'primary' | 'secondary' | 'neutral';
}

export interface Product {
  id: string;
  name: string;
  shortName: string;
  category: Exclude<ProductCategory, 'all'>;
  categoryLabel: string;
  origin: string;
  certBadge: string;
  hsCode: string;
  batchCode: string;
  keyMetric: string;
  shortSpec: string;
  description: string;
  image: string;
  gallery: { src: string; alt: string }[];
  b2cPriceVnd: number;
  b2cUnit: string;
  b2cPackageDesc: string;
  b2bPriceUsdPerKg: number;
  b2bMoqKg: number;
  b2bStepKg: number;
  b2bPackageDesc: string;
  featuredOnHome: boolean;
  gauges: LabGauge[];
  techSpecs: TechSpecRow[];
}

export const CATEGORY_FILTERS: { id: ProductCategory; label: string; mobileLabel: string }[] = [
  { id: 'all', label: 'Tất cả (6)', mobileLabel: 'Tất cả (6)' },
  { id: 'que', label: 'Quế & Tinh dầu', mobileLabel: 'Quế' },
  { id: 'hoi', label: 'Hoa Hồi', mobileLabel: 'Hoa Hồi' },
  { id: 'tieu', label: 'Hồ Tiêu', mobileLabel: 'Hồ Tiêu' },
  { id: 'nghe-gung', label: 'Nghệ & Gừng', mobileLabel: 'Nghệ & Gừng' },
];

export const PRODUCTS: Product[] = [
  {
    id: 'que-thanh-yen-bai',
    name: 'Quế Thanh Hữu Cơ Yên Bái (Cassia Grade A)',
    shortName: 'Quế Thanh Hữu Cơ',
    category: 'que',
    categoryLabel: 'Quế & Tinh dầu',
    origin: 'Yên Bái',
    certBadge: 'USDA & EU Organic',
    hsCode: '0906.11',
    batchCode: '#MQV-2608',
    keyMetric: 'Tinh dầu 4.8%',
    shortSpec: 'Độ ẩm ≤ 12.5% · Chiều dài 30–40cm · Vụ Thu 2026',
    description:
      'Vỏ quế thu hoạch từ cây trên 15 năm tuổi tại Văn Yên, cuộn ống tự nhiên, hương thơm ngọt sâu, không chất bảo quản hay lưu huỳnh.',
    image: IMAGES.cinnamonQuills,
    gallery: [
      { src: IMAGES.cinnamonQuills, alt: 'Cận cảnh thanh quế hữu cơ Yên Bái' },
      { src: IMAGES.originFarmers, alt: 'Thu hoạch quế Văn Yên' },
      { src: IMAGES.heroForest, alt: 'Rừng quế Yên Bái trong sương sớm' },
    ],
    b2cPriceVnd: 240000,
    b2cUnit: '250g',
    b2cPackageDesc: 'Túi Kraft 250g có khóa zip',
    b2bPriceUsdPerKg: 4.9,
    b2bMoqKg: 500,
    b2bStepKg: 50,
    b2bPackageDesc: 'MOQ 500 kg · Thùng carton 10kg',
    featuredOnHome: true,
    gauges: [
      {
        label: 'Hàm lượng Tinh dầu',
        valueText: '4.8%',
        percentage: 82,
        tone: 'primary',
        note: 'Vượt chuẩn xuất khẩu tối thiểu (≥ 3.5%)',
      },
      {
        label: 'Độ ẩm thực tế',
        valueText: '11.8%',
        percentage: 52,
        tone: 'secondary',
        note: 'An toàn vận chuyển đường biển (≤ 12.5%)',
      },
      {
        label: 'Độ tinh khiết',
        valueText: '99.6%',
        percentage: 94,
        tone: 'secondary',
        note: 'Không tạp chất, không nấm mốc (Aflatoxin âm tính)',
      },
    ],
    techSpecs: [
      {
        parameter: 'Hàm lượng Cinnamaldehyde',
        result: '82.4% trong tinh dầu',
        method: 'Sắc ký khí GC-MS',
        tone: 'primary',
      },
      {
        parameter: 'Tro tổng / Tro không tan',
        result: '≤ 4.0% / ≤ 0.8%',
        method: 'ISO 928 & ISO 930',
        tone: 'secondary',
      },
      {
        parameter: 'Quy cách đóng gói xuất khẩu',
        result: '10 kg / Thùng Carton 5 lớp',
        method: 'Lót túi PE chống ẩm, 7 tấn / Cont 20ft',
        tone: 'neutral',
      },
    ],
  },
  {
    id: 'hoa-hoi-lang-son',
    name: 'Hoa Hồi Cánh Đều Loại A (Star Anise)',
    shortName: 'Hoa Hồi Cánh Đều',
    category: 'hoi',
    categoryLabel: 'Hoa Hồi',
    origin: 'Lạng Sơn',
    certBadge: 'USDA & EU Organic',
    hsCode: '0909.61',
    batchCode: '#MQV-2609',
    keyMetric: 'Tinh dầu 5.2%',
    shortSpec: 'Độ ẩm ≤ 12.0% · Đường kính ≥ 2.5cm · Nguyên cánh',
    description:
      'Hoa hồi vụ Thu Lạng Sơn cánh to đều 8 cánh nguyên vẹn, màu nâu cánh gián tự nhiên, giàu Anethole và hương thơm nồng ấm đặc trưng.',
    image: IMAGES.starAnise,
    gallery: [
      { src: IMAGES.starAnise, alt: 'Hoa hồi cánh đều Lạng Sơn' },
      { src: IMAGES.dryingYard, alt: 'Phơi nắng giàn tre truyền thống' },
      { src: IMAGES.spiceAtelier, alt: 'Kiểm định và lưu mẫu lô hoa hồi' },
    ],
    b2cPriceVnd: 285000,
    b2cUnit: '500g',
    b2cPackageDesc: 'Túi Kraft 500g hữu cơ',
    b2bPriceUsdPerKg: 5.8,
    b2bMoqKg: 250,
    b2bStepKg: 50,
    b2bPackageDesc: 'MOQ 250 kg · Thùng carton 10kg',
    featuredOnHome: true,
    gauges: [
      {
        label: 'Hàm lượng Tinh dầu',
        valueText: '5.2%',
        percentage: 89,
        tone: 'primary',
        note: 'Vượt chuẩn xuất khẩu Châu Âu (≥ 4.0%)',
      },
      {
        label: 'Độ ẩm thực tế',
        valueText: '11.4%',
        percentage: 48,
        tone: 'secondary',
        note: 'An toàn bảo quản dài ngày (≤ 12.0%)',
      },
      {
        label: 'Tỷ lệ cánh nguyên',
        valueText: '96.0%',
        percentage: 96,
        tone: 'secondary',
        note: 'Sàng lọc thủ công 8 cánh đồng đều ≥ 2.5cm',
      },
    ],
    techSpecs: [
      {
        parameter: 'Hàm lượng Trans-Anethole',
        result: '88.6% trong tinh dầu',
        method: 'Sắc ký khí GC-MS',
        tone: 'primary',
      },
      {
        parameter: 'Tỷ lệ hoa vỡ / tạp chất',
        result: '≤ 4.0% / ≤ 0.3%',
        method: 'Kiểm tra ngoại quan & ISO 927',
        tone: 'secondary',
      },
      {
        parameter: 'Quy cách đóng gói xuất khẩu',
        result: '10 kg / Thùng Carton hoặc Bao PP',
        method: '5.5 tấn / Cont 20ft, chứng từ Phyto & COA',
        tone: 'neutral',
      },
    ],
  },
  {
    id: 'tieu-den-phu-quoc',
    name: 'Tiêu Đen Hữu Cơ Sàng 580 Phú Quốc',
    shortName: 'Tiêu Đen Sàng 580',
    category: 'tieu',
    categoryLabel: 'Hồ Tiêu',
    origin: 'Phú Quốc',
    certBadge: 'EU / USDA Organic',
    hsCode: '0904.11',
    batchCode: '#MQV-2611',
    keyMetric: 'Piperine 4.6%',
    shortSpec: 'Độ ẩm ≤ 13.0% · Tạp chất < 0.2% · Sàng 580g/L',
    description:
      'Hạt tiêu đen Phú Quốc thu hái khi chín đỏ, phơi nắng tự nhiên, tỷ trọng cao 580g/L, cay thơm sâu và hậu vị thanh sạch.',
    image: IMAGES.blackPepper,
    gallery: [
      { src: IMAGES.blackPepper, alt: 'Hạt tiêu đen hữu cơ Phú Quốc sàng 580' },
      { src: IMAGES.dryingYard, alt: 'Sân phơi nông sản hữu cơ' },
      { src: IMAGES.spiceAtelier, alt: 'Phòng thử nếm và kiểm định chất lượng' },
    ],
    b2cPriceVnd: 310000,
    b2cUnit: '500g',
    b2cPackageDesc: 'Hũ thủy tinh nắp gỗ 500g',
    b2bPriceUsdPerKg: 6.4,
    b2bMoqKg: 1000,
    b2bStepKg: 100,
    b2bPackageDesc: 'MOQ 1.000 kg · Bao Kraft 25kg',
    featuredOnHome: true,
    gauges: [
      {
        label: 'Hàm lượng Piperine',
        valueText: '4.6%',
        percentage: 85,
        tone: 'primary',
        note: 'Tạo độ cay nồng bền vị (ISO 5564)',
      },
      {
        label: 'Độ ẩm thực tế',
        valueText: '12.1%',
        percentage: 55,
        tone: 'secondary',
        note: 'Đạt chuẩn ASTA & ESA (≤ 13.0%)',
      },
      {
        label: 'Tỷ trọng hạt',
        valueText: '580 g/L',
        percentage: 92,
        tone: 'secondary',
        note: 'Hạt chắc mẩy, tạp chất ngoại lai < 0.2%',
      },
    ],
    techSpecs: [
      {
        parameter: 'Tinh dầu bay hơi',
        result: '3.4% – 3.8%',
        method: 'ISO 6571',
        tone: 'primary',
      },
      {
        parameter: 'Vi sinh (Salmonella / E.coli)',
        result: 'Âm tính / < 10 CFU/g',
        method: 'Xử lý hơi nước tiệt trùng Steam Sterilized',
        tone: 'secondary',
      },
      {
        parameter: 'Quy cách đóng gói xuất khẩu',
        result: '25 kg / Bao Kraft 3 lớp lót PE',
        method: '15 tấn / Cont 20ft (FOB Cát Lái / Hải Phòng)',
        tone: 'neutral',
      },
    ],
  },
  {
    id: 'bot-nghe-vang-tay-nguyen',
    name: 'Bột Nghệ Vàng Hữu Cơ Tây Nguyên',
    shortName: 'Nghệ & Gừng Sẻ Lát',
    category: 'nghe-gung',
    categoryLabel: 'Nghệ & Gừng',
    origin: 'Tây Nguyên',
    certBadge: 'USDA & EU Organic',
    hsCode: '0910.30',
    batchCode: '#MQV-2614',
    keyMetric: 'Curcumin 5.1%',
    shortSpec: 'Độ ẩm ≤ 10.5% · Sấy lạnh, nghiền mịn 80 mesh',
    description:
      'Nghệ vàng giống bản địa trồng trên đất đỏ bazan Tây Nguyên, sấy lạnh tuần hoàn ở 42°C để giữ trọn màu cam ấm và hàm lượng Curcumin tự nhiên.',
    image: IMAGES.turmericGinger,
    gallery: [
      { src: IMAGES.turmericGinger, alt: 'Nghệ vàng hữu cơ Tây Nguyên sấy lạnh' },
      { src: IMAGES.spiceAtelier, alt: 'Lưu mẫu bột nghệ chuẩn phòng lab' },
      { src: IMAGES.dryingYard, alt: 'Quy trình sơ chế nguyên liệu sạch' },
    ],
    b2cPriceVnd: 195000,
    b2cUnit: '500g',
    b2cPackageDesc: 'Túi Kraft 500g chống tia UV',
    b2bPriceUsdPerKg: 3.75,
    b2bMoqKg: 500,
    b2bStepKg: 50,
    b2bPackageDesc: 'MOQ 500 kg · Bao 20kg lót PE',
    featuredOnHome: true,
    gauges: [
      {
        label: 'Hàm lượng Curcumin',
        valueText: '5.1%',
        percentage: 86,
        tone: 'primary',
        note: 'Giống nghệ nếp đỏ Tây Nguyên giàu hoạt chất',
      },
      {
        label: 'Độ ẩm thực tế',
        valueText: '9.8%',
        percentage: 42,
        tone: 'secondary',
        note: 'Sấy lạnh khép kín (≤ 10.5%)',
      },
      {
        label: 'Độ mịn sàng',
        valueText: '80 mesh',
        percentage: 90,
        tone: 'secondary',
        note: 'Nghiền siêu mịn không vón cục, không phẩm màu',
      },
    ],
    techSpecs: [
      {
        parameter: 'Kim loại nặng (Chì / Asen / Cadimi)',
        result: 'Không phát hiện (ND)',
        method: 'ICP-MS chuẩn EU Reg 2023/915',
        tone: 'primary',
      },
      {
        parameter: 'Tro tổng / Tro không tan',
        result: '≤ 6.5% / ≤ 1.0%',
        method: 'ISO 928 & ISO 930',
        tone: 'secondary',
      },
      {
        parameter: 'Quy cách đóng gói xuất khẩu',
        result: '20 kg / Bao Kraft lót túi bạc',
        method: '12 tấn / Cont 20ft, kèm COA từng lô',
        tone: 'neutral',
      },
    ],
  },
  {
    id: 'que-dieu-cigar-van-yen',
    name: 'Quế Điếu Cigar Xuất Khẩu Văn Yên',
    shortName: 'Quế Điếu Cigar',
    category: 'que',
    categoryLabel: 'Quế & Tinh dầu',
    origin: 'Văn Yên',
    certBadge: 'USDA & EU Organic',
    hsCode: '0906.11',
    batchCode: '#MQV-2618',
    keyMetric: 'Tinh dầu 4.4%',
    shortSpec: 'Độ ẩm ≤ 12.0% · Cắt đều 8cm hoặc 15cm',
    description:
      'Quế điếu cuộn tròn thủ công, cắt chuẩn kích thước 8cm hoặc 15cm chuyên dùng cho pha chế trà, cà phê, rượu vang nóng và đóng gói bán lẻ tại Châu Âu.',
    image: IMAGES.cinnamonQuills,
    gallery: [
      { src: IMAGES.cinnamonQuills, alt: 'Quế điếu Cigar Văn Yên cắt đều' },
      { src: IMAGES.originFarmers, alt: 'Thủ công cuộn ống quế tại Văn Yên' },
      { src: IMAGES.heroForest, alt: 'Vùng quế đại ngàn Yên Bái' },
    ],
    b2cPriceVnd: 260000,
    b2cUnit: '250g',
    b2cPackageDesc: 'Hộp quà thủ công 250g',
    b2bPriceUsdPerKg: 5.4,
    b2bMoqKg: 500,
    b2bStepKg: 50,
    b2bPackageDesc: 'MOQ 500 kg · Thùng carton 10kg',
    featuredOnHome: false,
    gauges: [
      {
        label: 'Hàm lượng Tinh dầu',
        valueText: '4.4%',
        percentage: 78,
        tone: 'primary',
        note: 'Đạt chuẩn pha chế & đóng hộp cao cấp',
      },
      {
        label: 'Độ ẩm thực tế',
        valueText: '11.5%',
        percentage: 49,
        tone: 'secondary',
        note: 'Giữ độ giòn thơm, không mốc (≤ 12.0%)',
      },
      {
        label: 'Độ đồng đều kích thước',
        valueText: '98.2%',
        percentage: 98,
        tone: 'secondary',
        note: 'Cắt chính xác 8cm / 15cm, đường kính 12–16mm',
      },
    ],
    techSpecs: [
      {
        parameter: 'Cinnamaldehyde',
        result: '80.5% trong tinh dầu',
        method: 'GC-MS',
        tone: 'primary',
      },
      {
        parameter: 'Tỷ lệ vụn gãy',
        result: '≤ 1.5%',
        method: 'Kiểm tra đóng thùng thủ công',
        tone: 'secondary',
      },
      {
        parameter: 'Quy cách đóng gói xuất khẩu',
        result: '10 kg / Thùng Carton chia vách',
        method: 'Chống va đập đường biển, OEM nhãn riêng',
        tone: 'neutral',
      },
    ],
  },
  {
    id: 'gung-se-hoa-binh',
    name: 'Gừng Sẻ Sấy Lát Nguyên Củ Hòa Bình',
    shortName: 'Gừng Sẻ Sấy Lát',
    category: 'nghe-gung',
    categoryLabel: 'Nghệ & Gừng',
    origin: 'Hòa Bình',
    certBadge: 'USDA & EU Organic',
    hsCode: '0910.11',
    batchCode: '#MQV-2620',
    keyMetric: 'Tinh dầu 2.8%',
    shortSpec: 'Độ ẩm ≤ 11.0% · Vị cay nồng tự nhiên',
    description:
      'Gừng sẻ củ nhỏ vùng cao Hòa Bình giàu Gingerol, thái lát mỏng giữ nguyên vỏ hoặc cạo vỏ nhẹ, sấy sạch cho ngành trà thảo mộc và gia vị hữu cơ.',
    image: IMAGES.turmericGinger,
    gallery: [
      { src: IMAGES.turmericGinger, alt: 'Gừng sẻ hữu cơ thái lát sấy khô' },
      { src: IMAGES.dryingYard, alt: 'Phơi và sấy kiểm soát nhiệt' },
      { src: IMAGES.spiceAtelier, alt: 'Kiểm nghiệm độ cay Gingerol' },
    ],
    b2cPriceVnd: 215000,
    b2cUnit: '500g',
    b2cPackageDesc: 'Túi Kraft 500g khóa zip',
    b2bPriceUsdPerKg: 4.2,
    b2bMoqKg: 500,
    b2bStepKg: 50,
    b2bPackageDesc: 'MOQ 500 kg · Bao PP 15kg',
    featuredOnHome: false,
    gauges: [
      {
        label: 'Hàm lượng Tinh dầu',
        valueText: '2.8%',
        percentage: 74,
        tone: 'primary',
        note: 'Gừng sẻ bản địa thơm nồng hơn gừng cao sản',
      },
      {
        label: 'Độ ẩm thực tế',
        valueText: '10.2%',
        percentage: 45,
        tone: 'secondary',
        note: 'Sấy nhiệt đối lưu chuẩn thực phẩm (≤ 11.0%)',
      },
      {
        label: 'Độ sạch không dư lượng',
        valueText: '100%',
        percentage: 100,
        tone: 'secondary',
        note: 'Âm tính 500+ hoạt chất thuốc BVTV (Eurofins)',
      },
    ],
    techSpecs: [
      {
        parameter: 'Hoạt chất Gingerol & Shogaol',
        result: '1.95% tổng khối lượng khô',
        method: 'HPLC',
        tone: 'primary',
      },
      {
        parameter: 'Lưu huỳnh (SO2)',
        result: 'Không sử dụng (0 ppm)',
        method: 'Cam kết hữu cơ EU/USDA',
        tone: 'secondary',
      },
      {
        parameter: 'Quy cách đóng gói xuất khẩu',
        result: '15 kg / Bao PP hoặc Thùng Carton',
        method: '8 tấn / Cont 20ft, giao FOB Hải Phòng',
        tone: 'neutral',
      },
    ],
  },
];

export function formatVnd(amount: number): string {
  return `${amount.toLocaleString('vi-VN')}đ`;
}

export function formatUsd(amount: number): string {
  return `$${amount.toLocaleString('en-US', {
    minimumFractionDigits: amount % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  })}`;
}

export function formatUsdPrecise(amount: number): string {
  return `$${amount.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}
