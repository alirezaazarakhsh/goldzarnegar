import { Calendar, CheckCircle2 } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { AppointmentRequest, JewelryPiece } from '../types/gold';
import { toPersianDigits } from '../utils/formatters';

interface AppointmentPageProps {
  pieces: JewelryPiece[];
  savedPieceCodes: string[];
  appointments: AppointmentRequest[];
  onCreateAppointment: (req: Omit<AppointmentRequest, 'id' | 'createdAt'>) => void;
  onOpenPiece: (piece: JewelryPiece) => void;
}

export function AppointmentPage({
  pieces,
  savedPieceCodes,
  appointments,
  onCreateAppointment,
  onOpenPiece,
}: AppointmentPageProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [branch, setBranch] = useState('شعبه مرکزی تهران (خیابان فرشته)');
  const [preferredDate, setPreferredDate] = useState('پنج‌شنبه ۲۷ آذر');
  const [preferredSlot, setPreferredSlot] = useState('۱۶:۰۰ تا ۱۸:۰۰');
  const [requestType, setRequestType] = useState<
    'بازدید حضوری کلکسیون' | 'مشاوره طراحی و ساخت اختصاصی'
  >('بازدید حضوری کلکسیون');
  const [note, setNote] = useState('');
  const [formError, setFormError] = useState('');
  const [justSubmitted, setJustSubmitted] = useState(false);

  const savedPiecesList = pieces.filter((p) => savedPieceCodes.includes(p.code));

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormError('');
    setJustSubmitted(false);

    if (fullName.trim().length < 2) {
      setFormError('لطفاً نام و نام خانوادگی خود را وارد کنید.');
      return;
    }

    const cleanedPhone = phone.trim();
    if (cleanedPhone.length < 8) {
      setFormError('لطفاً شماره تماس معتبر جهت هماهنگی وارد کنید.');
      return;
    }

    onCreateAppointment({
      fullName: fullName.trim(),
      phone: cleanedPhone,
      branch,
      preferredDate,
      preferredSlot,
      requestType,
      note: note.trim(),
      savedPieceCodes: [...savedPieceCodes],
    });

    setJustSubmitted(true);
    setFullName('');
    setPhone('');
    setNote('');
  };

  return (
    <section className="py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 pb-8 border-b border-[#E5DFD3]">
          <p className="text-xs font-medium text-[#A67C2E] mb-2">
            پذیرایی اختصاصی در نمایشگاه زرنگار
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#171513] text-balance">
            رزرو وقت بازدید حضوری و مشاوره طراحی
          </h1>
          <p className="text-sm text-[#575046] mt-3 max-w-2xl leading-7">
            بازدید از ویترین‌های تخصصی گالری زرنگار و جلسات مشاوره ساخت اختصاصی با تعیین وقت قبلی انجام می‌شود تا آثار نشان‌شده شما پیش از حضور در سالن آماده نمایش باشند.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-6">
            {savedPiecesList.length > 0 ? (
              <div className="p-6 bg-white border border-[#E5DFD3] rounded-2xl">
                <p className="text-sm font-semibold text-[#171513] mb-3">
                  آثار نشانه‌گذاری‌شده شما برای بازدید حضوری ({toPersianDigits(savedPiecesList.length)} مورد)
                </p>
                <div className="divide-y divide-[#EFEAE0]">
                  {savedPiecesList.map((piece) => (
                    <button
                      key={piece.id}
                      type="button"
                      onClick={() => onOpenPiece(piece)}
                      className="w-full py-2.5 text-right flex items-center justify-between gap-3 text-xs hover:text-[#A67C2E] transition-colors cursor-pointer"
                    >
                      <span className="font-medium text-[#171513]">{piece.title}</span>
                      <span className="font-mono text-[#6B6257] shrink-0">{piece.code}</span>
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="p-6 bg-white border border-[#E5DFD3] rounded-2xl text-xs text-[#575046] leading-6">
                می‌توانید از بخش <strong className="text-[#171513]">گالری آثار</strong> قطعات مورد علاقه خود را نشانه‌گذاری کنید تا در روز بازدید به‌صورت اختصاصی برای شما آماده شوند.
              </div>
            )}

            {appointments.length > 0 && (
              <div className="p-6 bg-[#F8F3E8] border border-[#E5DFD3] rounded-2xl space-y-3">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#171513]">
                  <CheckCircle2 className="w-4 h-4 text-[#2B6B46]" />
                  <span>درخواست‌های ثبت‌شده شما ({toPersianDigits(appointments.length)})</span>
                </div>
                <div className="space-y-2.5">
                  {appointments.slice(0, 4).map((appt) => (
                    <div
                      key={appt.id}
                      className="p-3.5 bg-white border border-[#E5DFD3] rounded-xl text-xs"
                    >
                      <div className="flex justify-between font-semibold text-[#171513]">
                        <span>{appt.fullName}</span>
                        <span className="font-mono text-[#A67C2E]">{appt.id}</span>
                      </div>
                      <p className="text-[#575046] mt-1">
                        {appt.branch} · {appt.preferredDate} ({appt.preferredSlot})
                      </p>
                      <p className="text-[#6B6257] mt-1">{appt.requestType}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-7 bg-white border border-[#E5DFD3] rounded-2xl p-6 sm:p-8">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="appt-name" className="block text-xs font-medium text-[#575046] mb-2">
                    نام و نام خانوادگی
                  </label>
                  <input
                    id="appt-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="مثلاً: سارا محمدی"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#E5DFD3] rounded-xl text-[#171513] focus:outline-none focus:border-[#A67C2E]"
                  />
                </div>

                <div>
                  <label htmlFor="appt-phone" className="block text-xs font-medium text-[#575046] mb-2">
                    شماره تماس
                  </label>
                  <input
                    id="appt-phone"
                    type="tel"
                    dir="ltr"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="09120000000"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#E5DFD3] rounded-xl text-[#171513] text-right tabular-nums focus:outline-none focus:border-[#A67C2E]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="appt-branch" className="block text-xs font-medium text-[#575046] mb-2">
                    انتخاب شعبه نمایشگاه
                  </label>
                  <select
                    id="appt-branch"
                    value={branch}
                    onChange={(e) => setBranch(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#E5DFD3] rounded-xl text-[#171513] focus:outline-none focus:border-[#A67C2E]"
                  >
                    <option value="شعبه مرکزی تهران (خیابان فرشته)">
                      شعبه مرکزی تهران (خیابان فرشته)
                    </option>
                    <option value="گالری بازار بزرگ تهران (راسته زرگرها)">
                      گالری بازار بزرگ تهران (راسته زرگرها)
                    </option>
                  </select>
                </div>

                <div>
                  <label htmlFor="appt-type" className="block text-xs font-medium text-[#575046] mb-2">
                    موضوع مراجعه
                  </label>
                  <select
                    id="appt-type"
                    value={requestType}
                    onChange={(e) =>
                      setRequestType(
                        e.target.value as 'بازدید حضوری کلکسیون' | 'مشاوره طراحی و ساخت اختصاصی',
                      )
                    }
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#E5DFD3] rounded-xl text-[#171513] focus:outline-none focus:border-[#A67C2E]"
                  >
                    <option value="بازدید حضوری کلکسیون">بازدید حضوری کلکسیون</option>
                    <option value="مشاوره طراحی و ساخت اختصاصی">
                      مشاوره طراحی و ساخت اختصاصی
                    </option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="appt-date" className="block text-xs font-medium text-[#575046] mb-2">
                    روز پیشنهادی
                  </label>
                  <select
                    id="appt-date"
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#E5DFD3] rounded-xl text-[#171513] focus:outline-none focus:border-[#A67C2E]"
                  >
                    <option value="پنج‌شنبه ۲۷ آذر">پنج‌شنبه ۲۷ آذر</option>
                    <option value="شنبه ۲۹ آذر">شنبه ۲۹ آذر</option>
                    <option value="یکشنبه ۳۰ آذر">یکشنبه ۳۰ آذر</option>
                    <option value="دوشنبه ۱ دی">دوشنبه ۱ دی</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="appt-slot" className="block text-xs font-medium text-[#575046] mb-2">
                    بازه زمانی
                  </label>
                  <select
                    id="appt-slot"
                    value={preferredSlot}
                    onChange={(e) => setPreferredSlot(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#E5DFD3] rounded-xl text-[#171513] focus:outline-none focus:border-[#A67C2E]"
                  >
                    <option value="۱۱:۰۰ تا ۱۳:۰۰">۱۱:۰۰ تا ۱۳:۰۰</option>
                    <option value="۱۴:۰۰ تا ۱۶:۰۰">۱۴:۰۰ تا ۱۶:۰۰</option>
                    <option value="۱۶:۰۰ تا ۱۸:۰۰">۱۶:۰۰ تا ۱۸:۰۰</option>
                    <option value="۱۸:۰۰ تا ۲۰:۰۰">۱۸:۰۰ تا ۲۰:۰۰</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="appt-note" className="block text-xs font-medium text-[#575046] mb-2">
                  توضیحات یا کد اثر مورد نظر (اختیاری)
                </label>
                <textarea
                  id="appt-note"
                  rows={3}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="در صورت تمایل کد آثار خاص یا ایده طراحی اختصاصی خود را بنویسید..."
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#E5DFD3] rounded-xl text-[#171513] focus:outline-none focus:border-[#A67C2E]"
                />
              </div>

              {formError && (
                <p className="text-xs font-medium text-[#A23B32]" role="alert">
                  {formError}
                </p>
              )}

              {justSubmitted && !formError && (
                <p className="text-xs font-medium text-[#2B6B46]" role="status">
                  وقت بازدید شما با موفقیت ثبت شد و کد رهگیری در فهرست کنار صفحه نمایش داده شد.
                </p>
              )}

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold bg-[#171513] text-[#FAF8F5] rounded-xl hover:bg-[#2C2722] transition-colors cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                <span>ثبت نهایی درخواست بازدید حضوری</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
