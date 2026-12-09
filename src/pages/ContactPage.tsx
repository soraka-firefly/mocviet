import React, { useEffect, useState } from 'react';
import { Mail, MapPin, Factory, CheckCircle2 } from 'lucide-react';
import { IMAGES } from '../data/images';
import { useStore } from '../context/StoreContext';
import { SmartImage } from '../components/SmartImage';

export function ContactPage() {
  const { contactPrefillNote, setContactPrefillNote } = useStore();

  const [fullName, setFullName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [email, setEmail] = useState('');
  const [portAndVolume, setPortAndVolume] = useState('');
  const [details, setDetails] = useState(contactPrefillNote);
  const [formError, setFormError] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (contactPrefillNote) {
      setDetails(contactPrefillNote);
    }
  }, [contactPrefillNote]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !details.trim()) {
      setFormError('Vui lòng điền Họ và tên, Email công việc và Nội dung yêu cầu.');
      return;
    }
    setFormError('');
    const refId = `EXP-${Math.floor(10000 + Math.random() * 90000)}`;
    setSubmittedRef(refId);
    setContactPrefillNote('');
  };

  const handleReset = () => {
    setSubmittedRef(null);
    setFullName('');
    setCompanyName('');
    setEmail('');
    setPortAndVolume('');
    setDetails('');
  };

  return (
    <div className="flex flex-col">
      {/* Full-Width Atelier Background Hero */}
      <section className="relative w-full min-h-[240px] md:min-h-[340px] flex items-end md:items-center overflow-hidden">
        <SmartImage
          src={IMAGES.spiceAtelier}
          alt="Phòng thử nếm gia vị Mộc Quế Việt"
          className="absolute inset-0 w-full h-full object-cover"
          fallbackLabel="Phòng thử nếm gia vị Mộc Quế Việt"
        />
        <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-scrim/85 via-scrim/55 to-scrim/20" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-8 md:py-12 w-full flex flex-col gap-3">
          <span className="font-label text-xs font-medium tracking-wider text-inverse-on-surface">
            Phòng Xuất Khẩu & Chăm Sóc Đối Tác
          </span>
          <h1 className="font-headline text-3xl md:text-[44px] md:leading-[52px] font-semibold text-inverse-on-surface text-balance">
            Kết Nối Hợp Tác & Yêu Cầu Mẫu Thử
          </h1>
          <p className="font-body text-sm md:text-lg text-inverse-on-surface/90 max-w-2xl">
            Đội ngũ chuyên viên xuất khẩu của Mộc Quế Việt sẵn sàng tư vấn quy cách đóng gói, chứng từ CO/COA và báo giá FOB/CIF trong vòng 24 giờ.
          </p>
        </div>
      </section>

      {/* Contact Form & Office Details */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 md:py-16 w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left: Form */}
        <div className="lg:col-span-7 rounded-3xl bg-surface-container-lowest border border-outline-variant p-6 sm:p-8 flex flex-col gap-6">
          <h2 className="font-headline text-2xl md:text-3xl font-medium text-on-surface">
            Gửi yêu cầu báo giá / Đặt lịch hẹn
          </h2>

          {submittedRef ? (
            <div className="rounded-2xl bg-secondary-container border border-secondary/30 p-6 flex flex-col gap-4">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-secondary shrink-0 mt-0.5" aria-hidden="true" />
                <div className="flex flex-col gap-1">
                  <h3 className="font-headline text-xl font-medium text-on-secondary-container">
                    Đã tiếp nhận yêu cầu #{submittedRef}
                  </h3>
                  <p className="font-body text-sm text-on-secondary-container/90">
                    Cảm ơn <strong>{fullName}</strong>
                    {companyName ? ` (${companyName})` : ''}. Phòng Xuất Khẩu sẽ phản hồi báo giá FOB/CIF và bản sao COA tới email{' '}
                    <span className="font-mono">{email}</span> trong vòng 24 giờ làm việc.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleReset}
                className="self-start rounded-full bg-secondary text-on-secondary px-5 py-2.5 font-label text-sm font-medium hover:bg-on-secondary-container transition-colors cursor-pointer"
              >
                Gửi yêu cầu khác
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-sm font-medium text-on-surface">
                    Họ và tên người liên hệ
                  </span>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Nguyễn Minh Tuấn"
                    className="w-full rounded-xl border border-outline-variant bg-surface-container-lowest px-4 py-3 font-body text-sm text-on-surface placeholder:text-on-surface-variant/70 focus:border-primary focus:outline-none"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-sm font-medium text-on-surface">
                    Tên doanh nghiệp / Đơn vị
                  </span>
                  <input
                    type="text"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="VD: Nordic Organic Spices AB"
                    className="w-full rounded-xl border border-outline-variant bg-surface-container-lowest px-4 py-3 font-body text-sm text-on-surface placeholder:text-on-surface-variant/70 focus:border-primary focus:outline-none"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-sm font-medium text-on-surface">
                    Email công việc
                  </span>
                  <div className="relative flex items-center">
                    <Mail
                      className="w-4 h-4 absolute left-3.5 text-on-surface-variant pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="import@company.com"
                      className="w-full rounded-xl border border-outline-variant bg-surface-container-lowest pl-10 pr-4 py-3 font-body text-sm text-on-surface placeholder:text-on-surface-variant/70 focus:border-primary focus:outline-none"
                    />
                  </div>
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-sm font-medium text-on-surface">
                    Số lượng dự kiến / Cảng đích
                  </span>
                  <input
                    type="text"
                    value={portAndVolume}
                    onChange={(e) => setPortAndVolume(e.target.value)}
                    placeholder="VD: 1 Cont 20ft – Hamburg"
                    className="w-full rounded-xl border border-outline-variant bg-surface-container-lowest px-4 py-3 font-body text-sm text-on-surface placeholder:text-on-surface-variant/70 focus:border-primary focus:outline-none"
                  />
                </label>
              </div>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-sm font-medium text-on-surface">
                  Nội dung yêu cầu chi tiết
                </span>
                <textarea
                  rows={4}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Ghi rõ mặt hàng quan tâm (Quế thanh, Hoa hồi, Tiêu đen...), yêu cầu tinh dầu/độ ẩm hoặc địa chỉ nhận mẫu thử..."
                  className="w-full rounded-xl border border-outline-variant bg-surface-container-lowest px-4 py-3 font-body text-sm text-on-surface placeholder:text-on-surface-variant/70 focus:border-primary focus:outline-none"
                />
              </label>

              {formError && (
                <p role="alert" className="font-body text-sm text-error">
                  {formError}
                </p>
              )}

              <button
                type="submit"
                className="self-start inline-flex items-center justify-center rounded-full bg-primary text-on-primary px-8 py-3.5 font-label text-sm font-medium hover:bg-tertiary transition-colors duration-150 cursor-pointer"
              >
                Gửi yêu cầu báo giá
              </button>
            </form>
          )}
        </div>

        {/* Right: Addresses & Direct Export Desk */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="rounded-3xl bg-surface-container-low border border-outline-variant p-6 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <MapPin className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
              <h3 className="font-headline text-xl font-medium text-on-surface">
                Văn phòng Giao dịch Hà Nội
              </h3>
            </div>
            <p className="font-body text-sm text-on-surface-variant leading-relaxed">
              Tầng 6, Tòa nhà Văn phòng Hoàng Thành, Quận Ba Đình, Hà Nội, Việt Nam
            </p>
            <div className="flex flex-col gap-1 pt-3 border-t border-outline-variant">
              <span className="font-mono text-sm text-on-surface tabular-nums">
                +84 (0) 24 3829 6688
              </span>
              <span className="font-mono text-sm text-primary">
                export@mocqueviet.vn
              </span>
            </div>
          </div>

          <div className="rounded-3xl bg-surface-container-low border border-outline-variant p-6 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <Factory className="w-5 h-5 text-secondary shrink-0" aria-hidden="true" />
              <h3 className="font-headline text-xl font-medium text-on-surface">
                Nhà máy Sơ chế & Kho Lạnh
              </h3>
            </div>
            <p className="font-body text-sm text-on-surface-variant leading-relaxed">
              Cụm Công nghiệp Bắc Văn Yên, Xã Đông Cuông, Huyện Văn Yên, Tỉnh Yên Bái
            </p>
            <span className="font-label text-xs font-medium text-secondary">
              Đạt chuẩn ISO 22000:2018 & HACCP
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
