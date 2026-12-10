# فنی — چینش‌یار بسته هدیه
پایه Daramadsazan یک frontend فارسی RTL با catalog نمونه و referral محلی است. backend سفارش، stock، checkout، پرداخت و attribution واقعی وجود ندارد.

## معماری
ماژول client-side؛ ورودی از catalog موجود، الگوریتم deterministic برای انتخاب 2–4 محصول با تگ و بازه قیمت نمونه. هر کارت isIllustrative=true. مجموع قیمت فقط نمایشی است.

## داده و API
GiftPreset(id, occasion, theme, budgetMin, budgetMax, productIds[])
GiftComposition(id, presetId, selectedProductIds[], createdAt)
در MVP localStorage/حافظه؛ API لازم نیست. در فاز بعد فقط API مدیریت preset، نه سفارش یا پرداخت.

## امنیت و نقشه راه
متن escape شود، داده شخصی گیرنده ذخیره نشود، share فقط فهرست اقلام باشد، امکان حذف محلی و برچسب قیمت نمونه. تطبیق فیلدهای catalog → الگوریتم → کارت share → تست فروشگاه/کاربر. معیار پذیرش: هیچ endpoint خرید، هر کارت SAMPLE و disclaimer قیمت. کد اجرایی اضافه نشده تا ساختار catalog بررسی شود.
