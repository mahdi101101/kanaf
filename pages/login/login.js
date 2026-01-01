

document.getElementById("registerForm").addEventListener("submit", function(e) {
    e.preventDefault(); // جلوگیری از رفرش شدن فرم
  
    const formData = new FormData(this);
    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      password: formData.get("password"),
    };
  
    fetch("http://localhost:3000/api/v1/auth/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    })
    .then(res => {
      if (!res.ok) throw new Error("خطا در ثبت‌نام");
      return res.json();
    })
    .then(result => {
      console.log("ثبت‌نام موفق:", result);
      alert("ثبت‌نام با موفقیت انجام شد!");
    })
    .catch(err => {
      console.error("خطا:", err);
      alert("مشکلی پیش آمده، لطفاً دوباره تلاش کنید.");
    });
  });
  



