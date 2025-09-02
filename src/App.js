import { useState, useEffect, useRef } from "react";

// Bu bileşen input alanındaki değişiklikleri izleyerek toplam değişiklik sayısını gösterir. Ancak mevcut kodda sonsuz döngüye neden olan sorun bulunmaktadır.
// Görevler:
// 1. useEffect içindeki sonsuz döngüyü düzeltin ve yalnızca value state'i değiştiğinde count değerini güncelleyin.
//    - useEffect bağımlılık array'ini doğru bir şekilde ayarlayın.
// 2. Input alanına her değişiklik yapıldığında, "Toplam değişiklikler" değeri doğru şekilde artmalıdır.
// 3. Kullanıcı "value" alanını sıfırlamak için bir "Temizle" butonu ekleyin ve bu butona tıklandığında input değerini temizleyin ve bir değişiklik sayısı artışı yapmayın.
// 4. Kullanıcı "value" alanına yazı yazdıkça yazıyı konsola yazdıran bir console.log ekleyin.

// Bonus:
// - Kullanıcı "value" alanına hızlıca çok fazla değişiklik yaptığında (örneğin 5 değişiklik/3 saniye), uyarı gösterin ("Çok hızlı değişiklik yapıyorsunuz").
// – Toplam değişiklik sayısını 0'a eşitlendiğinde, bu durumu vurgulamak için görsel geri bildirim sağlayın (örn. "Hiç değişiklik yapılmadı" mesajı).
// - count değeri belirli bir eşik değere (örneğin 10) ulaştığında input alanını devre dışı bırakın ve mesaj gösterin (örn. "Maksimum değişiklik sayısına ulaştınız.").

// Tailwind ile ilgili istekler:
// 1. "Toplam değişiklikler" metninin rengini, değişiklik sayısına bağlı olarak dinamik hale getirin (düşük sayılar için yeşil, yüksek sayılar için kırmızı).
// 2. Input alanına yazı yazıldığında, alanın arka plan rengini geçici olarak farklı bir renge dönüştürerek görsel geri bildirim sağlayın.
// 3. "Temizle" butonunu hover ve focus durumları için görsel olarak belirgin hale getirin (arka plan rengini değiştirin veya gölge ekleyin).
// 4. Mobil cihazlar için input alanını daha büyük yapın ve yazı tipi boyutunu optimize edin.
// 5. Input alanı boş olduğunda, alanın kenar çizgisi ve placeholder rengini daha belirgin hale getirin.

export default function InputChanges() {
  const [value, setValue] = useState("");
  const [count, setCount] = useState(-1);
  const clearing = useRef(false);
  const changeSpeed = useRef([]);
  const [isActive, setisActive] = useState(false);

  // useEffect(() => {
  //   if (!clearing.current && value !== "") {
  //     setCount((c) => c + 1);
  //   }
  //   clearing.current = false;
  // }, [value]);

  useEffect(() => {
    if (!clearing.current && value !== "") {
      setCount((c) => c + 1);

      const now = Date.now();
      changeSpeed.current.push(now);

      const speed = 3000;
      changeSpeed.current = changeSpeed.current.filter(
        (time) => now - time <= speed
      );

      if (changeSpeed.current.length >= 5) {
        alert("Çok hızlı değişiklik yaptınız !");
        changeSpeed.current = [];
      }
    }
    clearing.current = false;
  }, [value]);

  function onChange(event) {
    console.log(event.target.value);
    setValue(event.target.value);

    setisActive(true);
    setTimeout(() => setisActive(false), 2000); //bg değişimi
  }

  function handleClean() {
    clearing.current = true;
    setValue("");
  }

  function handleReset() {
    setCount(0);
  }

  const labelColor = count < 5 ? "text-green-600" : "text-red-600"; //Dinamik renk değişimi

  return (
    <div className="mx-auto max-w-md p-8 mt-30">
      <label
        htmlFor="changes"
        className={`block text-xl font-medium leading-6 ${labelColor} text-center mb-4`}
      >
        Toplam değişiklikler ( {count} )
      </label>
      <div className="mt-2">
        <input
          id="changes"
          className={`px-2 block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300
           placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6" ${
             isActive ? "bg-gray-300" : "bg-white"
           }`}
          onChange={onChange}
          value={value}
          disabled={count >= 10}
        />
      </div>

      <div className="flex mt-4">
        <button
          className="flex border-2 border-lime-700 px-4 py-2 bg-lime-500 mt-4 mx-auto hover:scale-103 focus:bg-lime-600 "
          onClick={handleClean}
        >
          Temizle
        </button>
        <button
          className="flex border-2 border-lime-700 px-4 py-2 bg-lime-500 mt-4 mx-auto hover:scale-103 focus:bg-lime-600"
          onClick={handleReset}
        >
          Sayacı Sıfırla
        </button>
      </div>
      {count >= 10 && (
        <p className="mt-4 text-red-600 text-xl text-center">
          Maksimum değişiklik sayısına ulaştınız.
        </p>
      )}
    </div>
  );
}
