
const SUPABASE_URL = "https://xsvbaewfeoaasfzwyacw.supabase.co";
const SUPABASE_KEY = "sb_publishable_DzswaFRMJJqYxoa3i6m1kg_7rS6GK2L";

const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);

document.addEventListener("DOMContentLoaded", () => {
  const emailInput = document.querySelector("#email");
  const passwordInput = document.querySelector("#password");

  const signupButton = document.querySelector("#signup");
  const loginButton = document.querySelector("#login");
  const logoutButton = document.querySelector("#logout");

  if (signupButton) {
    signupButton.addEventListener("click", async () => {
      const { data, error } = await supabaseClient.auth.signUp({
        email: emailInput.value.trim(),
        password: passwordInput.value
      });

      if (error) {
        alert(error.message);
        return;
      }

      alert("تم إنشاء الحساب! تحقق من بريدك الإلكتروني.");
    });
  }

  if (loginButton) {
    loginButton.addEventListener("click", async () => {
      const { data, error } = await supabaseClient.auth.signInWithPassword({
        email: emailInput.value.trim(),
        password: passwordInput.value
      });

      if (error) {
        alert(error.message);
        return;
      }

      alert("تم تسجيل الدخول بنجاح!");
      location.reload();
    });
  }

  if (logoutButton) {
    logoutButton.addEventListener("click", async () => {
      await supabaseClient.auth.signOut();
      location.reload();
    });
  }
});
