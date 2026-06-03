import app from "./src/app.js";
import { supabase } from "./src/config/supabase.js";


if(supabase) {
  console.log("Supabase client initialized successfully");
}else {
  console.error("Failed to initialize Supabase client");
}

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
