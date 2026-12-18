/**
 * 무료배송 결제 금액 계산기 (B형)
 * 제작자: 최민수
 */
import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Calculator,
  CheckCircle2,
  Package,
  RotateCcw,
  ShoppingBag,
  Truck,
} from 'lucide-react';

type JudgmentType = '무료배송' | '추가 구매 안내' | '배송비 부과';

interface CalculationResult {
  regularPrice: number;
  discountAmount: number;
  freeShippingThreshold: number;
  paymentAmount: number;
  judgment: JudgmentType;
  shortfall: number;
}

const formatWon = (value: number): string => {
  return `${value.toLocaleString('ko-KR')}원`;
};

export default function App() {
  const [regularPriceInput, setRegularPriceInput] = useState<string>('');
  const [discountAmountInput, setDiscountAmountInput] = useState<string>('');
  const [thresholdInput, setThresholdInput] = useState<string>('');

  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [result, setResult] = useState<CalculationResult | null>(null);

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();

    const rawRegular = regularPriceInput.trim();
    const rawDiscount = discountAmountInput.trim();
    const rawThreshold = thresholdInput.trim();

    if (rawRegular === '' || rawDiscount === '' || rawThreshold === '') {
      setErrorMessage('값을 확인해주세요');
      setResult(null);
      return;
    }

    const regularPrice = Number(rawRegular);
    const discountAmount = Number(rawDiscount);
    const freeShippingThreshold = Number(rawThreshold);

    if (
      !Number.isFinite(regularPrice) ||
      !Number.isFinite(discountAmount) ||
      !Number.isFinite(freeShippingThreshold) ||
      regularPrice < 0 ||
      discountAmount < 0 ||
      freeShippingThreshold < 0 ||
      discountAmount > regularPrice
    ) {
      setErrorMessage('값을 확인해주세요');
      setResult(null);
      return;
    }

    const paymentAmount = regularPrice - discountAmount;
    let judgment: JudgmentType;

    if (paymentAmount >= freeShippingThreshold) {
      judgment = '무료배송';
    } else if (paymentAmount >= freeShippingThreshold - 5000) {
      judgment = '추가 구매 안내';
    } else {
      judgment = '배송비 부과';
    }

    const shortfall =
      judgment === '무료배송' ? 0 : freeShippingThreshold - paymentAmount;

    setErrorMessage(null);
    setResult({
      regularPrice,
      discountAmount,
      freeShippingThreshold,
      paymentAmount,
      judgment,
      shortfall,
    });
  };

  const handleReset = () => {
    setRegularPriceInput('');
    setDiscountAmountInput('');
    setThresholdInput('');
    setErrorMessage(null);
    setResult(null);
  };

  const applySample = (regular: number, discount: number, threshold: number) => {
    setRegularPriceInput(String(regular));
    setDiscountAmountInput(String(discount));
    setThresholdInput(String(threshold));
    setErrorMessage(null);
    setResult(null);
  };

  const progressRatio = result
    ? result.freeShippingThreshold === 0
      ? 100
      : Math.min(
          100,
          Math.max(0, Math.round((result.paymentAmount / result.freeShippingThreshold) * 100))
        )
    : 0;

  return (
    <div className="min-h-screen flex flex-col bg-[#f4f5f7] text-zinc-900">
      {/* 앱 화면 맨 위 제목줄 (필수 요구사항) */}
      <header className="w-full bg-white border-b border-zinc-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-4">
          <h1 className="text-base sm:text-lg font-bold tracking-tight text-zinc-900 whitespace-nowrap truncate">
            무료배송 결제 금액 계산기 (B형)
          </h1>
          <span className="text-sm font-medium text-zinc-600 whitespace-nowrap shrink-0">
            제작자 : 최민수
          </span>
        </div>
      </header>

      {/* 메인 콘텐츠 */}
      <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* 왼쪽: 금액 입력 폼 */}
          <section className="lg:col-span-5 bg-white border border-zinc-200 rounded-xl p-6 sm:p-7">
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-zinc-100">
              <div>
                <h2 className="text-lg font-semibold text-zinc-900">금액 입력</h2>
                <p className="text-xs text-zinc-500 mt-0.5">
                  정가, 할인액, 무료배송 기준을 입력하세요.
                </p>
              </div>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-500 hover:text-zinc-900 transition-colors py-1.5 px-2.5 rounded-md hover:bg-zinc-100 whitespace-nowrap shrink-0"
                title="입력 초기화"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>초기화</span>
              </button>
            </div>

            <form onSubmit={handleCalculate} noValidate className="space-y-5">
              <div>
                <label
                  htmlFor="regular-price"
                  className="block text-sm font-medium text-zinc-800 mb-1.5"
                >
                  상품정가
                </label>
                <div className="relative">
                  <input
                    id="regular-price"
                    type="number"
                    inputMode="numeric"
                    value={regularPriceInput}
                    onChange={(e) => setRegularPriceInput(e.target.value)}
                    placeholder="예: 35000"
                    className="w-full h-11 pl-3.5 pr-10 bg-zinc-50 border border-zinc-200 rounded-lg text-sm font-numeric text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:bg-white focus:border-zinc-900 focus:ring-2 focus:ring-zinc-900/10 transition-colors"
                  />
                  <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-medium text-zinc-500 pointer-events-none">
                    원
                  </span>
                </div>
              </div>

              <div>
                <label
                  htmlFor="discount-amount"
                  className="block text-sm font-medium text-zinc-800 mb-1.5"
                >
                  할인금액
                </label>
                <div className="relative">
                  <input
                    id="discount-amount"
                    type="number"
                    inputMode="numeric"
                    value={discountAmountInput}
                    onChange={(e) => setDiscountAmountInput(e.target.value)}
                    placeholder="예: 5000"
                    className="w-full h-11 pl-3.5 pr-10 bg-zinc-50 border border-zinc-200 rounded-lg text-sm font-numeric text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:bg-white focus:border-zinc-900 focus:ring-2 focus:ring-zinc-900/10 transition-colors"
                  />
                  <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-medium text-zinc-500 pointer-events-none">
                    원
                  </span>
                </div>
              </div>

              <div>
                <label
                  htmlFor="free-shipping-threshold"
                  className="block text-sm font-medium text-zinc-800 mb-1.5"
                >
                  무료배송기준
                </label>
                <div className="relative">
                  <input
                    id="free-shipping-threshold"
                    type="number"
                    inputMode="numeric"
                    value={thresholdInput}
                    onChange={(e) => setThresholdInput(e.target.value)}
                    placeholder="예: 30000"
                    className="w-full h-11 pl-3.5 pr-10 bg-zinc-50 border border-zinc-200 rounded-lg text-sm font-numeric text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:bg-white focus:border-zinc-900 focus:ring-2 focus:ring-zinc-900/10 transition-colors"
                  />
                  <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-medium text-zinc-500 pointer-events-none">
                    원
                  </span>
                </div>
              </div>

              <button
                type="submit"
                className="w-full h-11 mt-2 bg-zinc-900 hover:bg-zinc-800 active:scale-[0.99] text-white text-sm font-semibold rounded-lg flex items-center justify-center gap-2 transition-all cursor-pointer whitespace-nowrap"
              >
                <Calculator className="w-4 h-4" aria-hidden="true" />
                <span>계산하기</span>
              </button>
            </form>

            {/* 빠른 예시 입력 */}
            <div className="mt-6 pt-5 border-t border-zinc-100">
              <p className="text-xs font-medium text-zinc-500 mb-2.5">빠른 예시 입력</p>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => applySample(35000, 5000, 30000)}
                  className="py-2 px-2.5 text-xs font-medium text-zinc-700 bg-zinc-50 hover:bg-zinc-100 border border-zinc-200 rounded-lg transition-colors whitespace-nowrap truncate"
                >
                  무료배송 예시
                </button>
                <button
                  type="button"
                  onClick={() => applySample(32000, 4000, 30000)}
                  className="py-2 px-2.5 text-xs font-medium text-zinc-700 bg-zinc-50 hover:bg-zinc-100 border border-zinc-200 rounded-lg transition-colors whitespace-nowrap truncate"
                >
                  추가구매 예시
                </button>
                <button
                  type="button"
                  onClick={() => applySample(20000, 3000, 30000)}
                  className="py-2 px-2.5 text-xs font-medium text-zinc-700 bg-zinc-50 hover:bg-zinc-100 border border-zinc-200 rounded-lg transition-colors whitespace-nowrap truncate"
                >
                  배송비부과 예시
                </button>
              </div>
            </div>
          </section>

          {/* 오른쪽: 계산 결과 및 판정 기준 */}
          <section className="lg:col-span-7 space-y-6">
            {/* 결과 표시 카드 */}
            <div className="bg-white border border-zinc-200 rounded-xl p-6 sm:p-7 min-h-[260px] flex flex-col justify-between">
              <div className="flex items-center justify-between pb-4 border-b border-zinc-100">
                <h2 className="text-lg font-semibold text-zinc-900">계산 결과</h2>
                <span className="text-xs text-zinc-500">결제금액 및 배송 판정</span>
              </div>

              {errorMessage ? (
                <div
                  role="alert"
                  className="my-8 p-5 rounded-lg bg-rose-50 border border-rose-200 flex items-center gap-3.5"
                >
                  <AlertCircle className="w-5 h-5 text-rose-600 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-base font-semibold text-rose-800">{errorMessage}</p>
                    <p className="text-xs text-rose-600 mt-1">
                      빈칸이나 음수가 없는지, 할인금액이 상품정가보다 크지 않은지 확인하세요.
                    </p>
                  </div>
                </div>
              ) : result ? (
                <div className="py-6 space-y-6">
                  {/* 핵심 출력: 결제 금액 + 판정 */}
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                    <div>
                      <p className="text-xs font-medium text-zinc-500 mb-1">결제 금액</p>
                      <p className="text-3xl sm:text-4xl font-bold font-numeric tracking-tight text-zinc-900">
                        {formatWon(result.paymentAmount)}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      {result.judgment === '무료배송' && (
                        <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" aria-hidden="true" />
                          <span className="text-sm font-semibold whitespace-nowrap">무료배송</span>
                        </div>
                      )}
                      {result.judgment === '추가 구매 안내' && (
                        <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-amber-50 border border-amber-200 text-amber-800">
                          <ShoppingBag className="w-4 h-4 text-amber-600 shrink-0" aria-hidden="true" />
                          <span className="text-sm font-semibold whitespace-nowrap">추가 구매 안내</span>
                        </div>
                      )}
                      {result.judgment === '배송비 부과' && (
                        <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-rose-50 border border-rose-200 text-rose-800">
                          <Truck className="w-4 h-4 text-rose-600 shrink-0" aria-hidden="true" />
                          <span className="text-sm font-semibold whitespace-nowrap">배송비 부과</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* 부족분 안내: 무료배송이 아닐 때만 출력 */}
                  {result.judgment !== '무료배송' && (
                    <div className="p-4 rounded-lg bg-zinc-50 border border-zinc-200 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5 text-zinc-800">
                        <ArrowRight className="w-4 h-4 text-zinc-600 shrink-0" aria-hidden="true" />
                        <p className="text-sm font-semibold">
                          <span className="font-numeric text-zinc-900">
                            {formatWon(result.shortfall)}
                          </span>{' '}
                          더 구매하면 무료배송
                        </p>
                      </div>
                      <span className="text-xs font-numeric text-zinc-500 whitespace-nowrap shrink-0">
                        기준 {formatWon(result.freeShippingThreshold)}
                      </span>
                    </div>
                  )}

                  {/* 무료배송 달성률 게이지 */}
                  <div>
                    <div className="flex items-center justify-between text-xs text-zinc-500 mb-1.5">
                      <span>무료배송 기준 달성률</span>
                      <span className="font-numeric font-medium text-zinc-700">{progressRatio}%</span>
                    </div>
                    <svg
                      className="w-full h-2 rounded-sm bg-zinc-100 overflow-hidden"
                      role="progressbar"
                      aria-valuenow={progressRatio}
                      aria-valuemin={0}
                      aria-valuemax={100}
                    >
                      <rect
                        x="0"
                        y="0"
                        width={`${progressRatio}%`}
                        height="8"
                        rx="2"
                        className={`transition-all duration-300 ${
                          result.judgment === '무료배송'
                            ? 'fill-emerald-600'
                            : result.judgment === '추가 구매 안내'
                            ? 'fill-amber-500'
                            : 'fill-zinc-700'
                        }`}
                      />
                    </svg>
                  </div>

                  {/* 계산 내역 요약 */}
                  <div className="pt-4 border-t border-zinc-100 grid grid-cols-3 gap-4 text-sm">
                    <div>
                      <p className="text-xs text-zinc-500">상품정가</p>
                      <p className="font-numeric font-medium text-zinc-900 mt-0.5">
                        {formatWon(result.regularPrice)}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-zinc-500">할인금액</p>
                      <p className="font-numeric font-medium text-zinc-900 mt-0.5">
                        -{formatWon(result.discountAmount)}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-zinc-500">무료배송기준</p>
                      <p className="font-numeric font-medium text-zinc-900 mt-0.5">
                        {formatWon(result.freeShippingThreshold)}
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="my-10 flex flex-col items-center justify-center text-center px-4">
                  <Package className="w-8 h-8 text-zinc-300 mb-3" aria-hidden="true" />
                  <p className="text-sm font-medium text-zinc-700">
                    왼쪽 입력칸에 금액을 입력하고 <span className="font-semibold text-zinc-900">계산하기</span> 버튼을 눌러주세요.
                  </p>
                  <p className="text-xs text-zinc-500 mt-1">
                    결제 금액과 무료배송 판정 및 부족 금액을 바로 확인할 수 있습니다.
                  </p>
                </div>
              )}
            </div>

            {/* 판정 기준 안내 테이블 */}
            <div className="bg-white border border-zinc-200 rounded-xl p-6 sm:p-7">
              <h3 className="text-sm font-semibold text-zinc-900 mb-3">판정 기준 안내</h3>
              <div className="divide-y divide-zinc-100 text-sm">
                <div className="py-2.5 flex items-center justify-between gap-4">
                  <span className="text-zinc-600">결제금액 ≥ 무료배송 기준</span>
                  <span className="font-semibold text-emerald-700 whitespace-nowrap shrink-0">
                    무료배송
                  </span>
                </div>
                <div className="py-2.5 flex items-center justify-between gap-4">
                  <span className="text-zinc-600">
                    기준 - 5,000원 ≤ 결제금액 &lt; 기준
                  </span>
                  <span className="font-semibold text-amber-700 whitespace-nowrap shrink-0">
                    추가 구매 안내
                  </span>
                </div>
                <div className="py-2.5 flex items-center justify-between gap-4">
                  <span className="text-zinc-600">결제금액 &lt; 기준 - 5,000원</span>
                  <span className="font-semibold text-rose-700 whitespace-nowrap shrink-0">
                    배송비 부과
                  </span>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
