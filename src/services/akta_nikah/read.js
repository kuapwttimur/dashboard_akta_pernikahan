import { supabase } from "../../supabaseClient";

const readAktaNikah = async ({ page = 1, limit = 10, startDate, endDate, searchQuery }) => {
  const from = (page - 1) * limit;
  const to = from + limit - 1;

  let query = supabase
    .from("akta_nikah")
    .select("*", { count: "exact" })
    .order("tanggal_nikah", { ascending: true });

  if (startDate) query = query.gte('tanggal_nikah', startDate);
  if (endDate) query = query.lte('tanggal_nikah', endDate);

  if (searchQuery) {
    query = query.or(
      `nama_suami.ilike.%${searchQuery}%,nama_istri.ilike.%${searchQuery}%`
    );
  }

  const { data, error, count } = await query.range(from, to);

  if (error) {
    console.error("Error fetching data:", error);
    throw error;
  }

  return { data, total: count };
};


export { readAktaNikah };
