import { createClient } from "@supabase/supabase-js";
import fs from "fs";

const env = {};
const lines = fs.readFileSync(".env.local", "utf8").split("\n");
for (const line of lines) {
  const idx = line.indexOf("=");
  if (idx !== -1) {
    const k = line.substring(0, idx).trim();
    const v = line.substring(idx + 1).trim().replace(/^["']|["']$/g, "");
    env[k] = v;
  }
}

const supabase = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.NEXT_PUBLIC_SUPABASE_ANON_KEY);

async function main() {
  const res = await supabase.auth.signInWithPassword({
    email: "test_runner@gmail.com",
    password: "password123",
  });

  console.log("Login Error:", res.error);
  console.log("Logged In User ID:", res.data?.user?.id);
  console.log("Session Access Token:", res.data?.session?.access_token ? "VALID" : "NONE");
}

main().catch(console.error);
