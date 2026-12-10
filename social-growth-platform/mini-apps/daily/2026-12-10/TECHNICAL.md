# فنی — آزمایشگاه هوک محتوا
پروژه میزبان frontend MVP با draft creation و localStorage است؛ backend AI، OAuth، انتشار زمان‌بندی‌شده و analytics وجود ندارد.

## معماری/داده
ماژول client-side بدون API بیرونی. HookExperiment: id, topic, audience, variants[{text, clarity, curiosity, fit, honesty}], selectedVariantId, createdAt, updatedAt. داده در localStorage با namespace و schema version.

## UX و امنیت
Create → Compare → Score → Select → Save as draft. امتیاز فقط self-assessment است، نه پیش‌بینی performance. ورودی محدود، render با textContent، حذف/export، labels، focus state، keyboard navigation و prefers-reduced-motion. پیام دائمی درباره عدم رمزگذاری و همگام‌سازی.

## Roadmap و تست
Wireframe، فرم و rubric، اتصال به draft store موجود پس از بررسی schema، unit tests برای scoring/migration، accessibility review. پذیرش: بدون network call به OAuth/AI؛ داده پس از refresh بماند؛ حذف کامل و export متن درست کار کند. کد افزوده نشده تا ساختار JS موجود بررسی و تست شود.
