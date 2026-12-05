
const startBtn = document.getElementById("startBtn");

if (startBtn) {
  startBtn.addEventListener("click", function () {
    window.location.href = "login.html";
  });
}

const loginForm = document.getElementById("loginForm");

if (loginForm) {
  loginForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;
    const errorMessage = document.getElementById("loginError");
    const loginButton = loginForm.querySelector("button");

    errorMessage.textContent = "";
    errorMessage.style.color = "#b54b4b";

    loginButton.disabled = true;
    loginButton.textContent = "جاري تسجيل الدخول...";

    try {
      if (!window.supabaseClient) {
        throw new Error("تعذر الاتصال بإعدادات Supabase");
      }

      // تحديد حساب الدخول باستخدام اسم المستخدم
      const accounts = {
        archive_admin: "renad44478@gmail.com",
        archive_employee: "rynadalshmrany82@gmail.com"
      };

      const email = accounts[username];

      if (!email) {
        errorMessage.textContent =
          "اسم المستخدم أو كلمة المرور غير صحيحة.";
        return;
      }

      const { data, error } =
        await window.supabaseClient.auth.signInWithPassword({
          email: email,
          password: password
        });

      if (error) {
        errorMessage.textContent =
          "اسم المستخدم أو كلمة المرور غير صحيحة.";
        return;
      }

      // التأكد من اسم المستخدم وصلاحية الحساب
      const { data: profile, error: profileError } =
        await window.supabaseClient
          .from("profiles")
          .select("username, role")
          .eq("id", data.user.id)
          .single();

      if (
        profileError ||
        !profile ||
        profile.username !== username ||
        !["admin", "employee"].includes(profile.role) ||
        (username === "archive_admin" && profile.role !== "admin") ||
        (username === "archive_employee" && profile.role !== "employee")
      ) {
        await window.supabaseClient.auth.signOut();

        errorMessage.textContent =
          "هذا الحساب غير مصرح له بالدخول إلى النظام.";
        return;
      }

      errorMessage.style.color = "#405e55";
      errorMessage.textContent =
        "تم تسجيل الدخول بنجاح! جاري الانتقال للصفحة الرئيسية.";

      window.location.replace("dashboard.html");

    } catch (error) {
      console.error("Login error:", error);

      errorMessage.textContent =
        "حدث خطأ أثناء تسجيل الدخول. حاولي مرة أخرى.";

    } finally {
      loginButton.disabled = false;
      loginButton.textContent = "دخول";
    }
  });
}
