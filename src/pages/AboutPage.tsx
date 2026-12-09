import { ArrowRight } from 'lucide-react';
import { IMAGES } from '../data/images';
import { useStore } from '../context/StoreContext';
import { SmartImage } from '../components/SmartImage';

export function AboutPage() {
  const { navigate } = useStore();

  return (
    <div className="flex flex-col">
      {/* Full-Width Storytelling Hero */}
      <section className="relative w-full min-h-[340px] md:min-h-[480px] flex items-end md:items-center overflow-hidden">
        <SmartImage
          src={IMAGES.dryingYard}
          alt="Sân phơi gia vị hữu cơ Mộc Quế Việt"
          className="absolute inset-0 w-full h-full object-cover"
          fallbackLabel="Vùng nguyên liệu Mộc Quế Việt"
        />
        <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-scrim/85 via-scrim/55 to-scrim/15" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-10 md:py-16 w-full">
          <div className="max-w-2xl flex flex-col gap-4">
            <span className="font-label text-xs font-medium tracking-wider text-inverse-on-surface">
              Thành lập từ 2016 · Đồng hành cùng bà con vùng cao
            </span>
            <h1 className="font-headline text-3xl sm:text-4xl md:text-[56px] md:leading-[64px] font-semibold text-inverse-on-surface text-balance">
              Giữ Trọn Hương Rừng Trong Từng Lô Hàng Xuất Khẩu
            </h1>
            <p className="font-body text-sm sm:text-base md:text-lg text-inverse-on-surface/90 leading-relaxed max-w-prose">
              Mộc Quế Việt ra đời từ khát vọng đưa gia vị hữu cơ Việt Nam vươn tầm thế giới mà vẫn bảo tồn sinh kế bền vững cho hơn 420 hộ nông dân vùng núi phía Bắc và Tây Nguyên.
            </p>
          </div>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="w-full bg-surface-container-low border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 md:py-10 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          <div className="flex flex-col gap-1">
            <span className="font-headline text-2xl sm:text-3xl md:text-[44px] md:leading-[52px] font-semibold text-primary tabular-nums">
              1.850 ha
            </span>
            <span className="font-body text-xs sm:text-sm text-on-surface-variant">
              Vùng nguyên liệu đạt chuẩn hữu cơ
            </span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="font-headline text-2xl sm:text-3xl md:text-[44px] md:leading-[52px] font-semibold text-secondary tabular-nums">
              420+
            </span>
            <span className="font-body text-xs sm:text-sm text-on-surface-variant">
              Hộ nông dân liên kết bao tiêu
            </span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="font-headline text-2xl sm:text-3xl md:text-[44px] md:leading-[52px] font-semibold text-primary tabular-nums">
              28
            </span>
            <span className="font-body text-xs sm:text-sm text-on-surface-variant">
              Quốc gia nhập khẩu thường xuyên
            </span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="font-headline text-2xl sm:text-3xl md:text-[44px] md:leading-[52px] font-semibold text-secondary tabular-nums">
              100%
            </span>
            <span className="font-body text-xs sm:text-sm text-on-surface-variant">
              Lô hàng kiểm nghiệm tinh dầu & ẩm độ
            </span>
          </div>
        </div>
      </section>

      {/* Vertical Storytelling Chapters */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 md:py-16 w-full flex flex-col gap-12 md:gap-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-t-arch rounded-b-2xl border border-outline-variant aspect-[3/4] bg-surface-container">
              <SmartImage
                src={IMAGES.originFarmers}
                alt="Bà con nông dân Văn Yên thu hoạch quế"
                className="w-full h-full object-cover"
                fallbackLabel="Thu hoạch quế Văn Yên"
              />
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-5">
            <span className="font-label text-xs font-medium tracking-wider text-secondary">
              Chương 01 · Vùng Quế Văn Yên
            </span>
            <h2 className="font-headline text-2xl md:text-4xl font-medium text-on-surface text-balance">
              Canh tác thuận tự nhiên, thu hái đúng tuổi cây
            </h2>
            <p className="font-body text-base text-on-surface-variant leading-relaxed max-w-prose">
              Chúng tôi chỉ thu hoạch những cây quế đủ 12–15 năm tuổi để hàm lượng tinh dầu tự nhiên đạt ngưỡng tối ưu từ 4.5% đến 5.2%. Toàn bộ quy trình làm cỏ, tỉa cành đều thực hiện thủ công, nói không với thuốc diệt cỏ và chất kích thích tăng trưởng.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col gap-5 order-2 lg:order-1">
            <span className="font-label text-xs font-medium tracking-wider text-primary">
              Chương 02 · Sơ chế & Kiểm định
            </span>
            <h2 className="font-headline text-2xl md:text-4xl font-medium text-on-surface text-balance">
              Phơi giàn tre truyền thống kết hợp phòng Lab chuẩn ISO
            </h2>
            <p className="font-body text-base text-on-surface-variant leading-relaxed max-w-prose">
              Sau khi phơi nắng tự nhiên hoặc sấy nhiệt ẩm kiểm soát ở 45°C để giữ trọn tinh dầu dễ bay hơi, mỗi lô hàng đều được đo độ ẩm, hàm lượng tinh dầu và sàng lọc tạp chất trước khi đóng gói vào container xuất khẩu.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => navigate('products')}
                className="inline-flex items-center gap-2 rounded-full bg-primary text-on-primary px-6 py-3 font-label text-sm font-medium hover:bg-tertiary transition-colors cursor-pointer"
              >
                <span>Khám phá danh mục sản phẩm</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => navigate('contact')}
                className="inline-flex items-center gap-2 rounded-full border border-outline-variant bg-surface-container-lowest text-on-surface px-6 py-3 font-label text-sm font-medium hover:bg-surface-container transition-colors cursor-pointer"
              >
                <span>Liên hệ tham quan nhà máy</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 order-1 lg:order-2">
            <div className="overflow-hidden rounded-t-arch rounded-b-2xl border border-outline-variant aspect-[4/3] bg-surface-container">
              <SmartImage
                src={IMAGES.spiceAtelier}
                alt="Phòng kiểm nghiệm và lưu mẫu gia vị Mộc Quế Việt"
                className="w-full h-full object-cover"
                fallbackLabel="Phòng kiểm nghiệm gia vị"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
