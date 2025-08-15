import { supabase } from "../../supabaseClient";

const readUsersProfile = async (page = 1, limit = 10) => {
    const from = (page - 1) * limit;
    const to = from + limit - 1;

    const { data, count, error } = await supabase
        .from("profile")
        .select(`
    *
  `, { count: "exact" })

        .order("created_at", { ascending: true })
        .range(from, to);

    if (error) throw error;

    return { data, count };
};

export { readUsersProfile };
