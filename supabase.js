(function () {
  if (!window.supabase || !window.supabase.createClient) {
    throw new Error("Supabase library did not load.");
  }

  const SUPABASE_URL =  "https://busdxkgdchnlujgzlzmb.supabase.co";
  const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_vedHa8Vdo9OiCVB5wcJplw_uWd3EDIv";

  window.supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
  );

  window.supabaseClient.auth.getSession()
    .then(({ error }) => {
      if (error) console.error("Supabase session error:", error);
    });
})();

var supabaseClient = window.supabaseClient;