import { supabase } from '../../supabaseClient';

export const updateAktaNikah = async (id, data) => {
  const { error } = await supabase
    .from('akta_nikah')
    .update(data)
    .eq('id', id);

  if (error) throw error;
};
