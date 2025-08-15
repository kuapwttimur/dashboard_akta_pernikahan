import { supabase } from '../../supabaseClient.js';

// Hapus satu data berdasarkan ID
export const deleteAktaNikahById = async (id) => {
  const { error } = await supabase
    .from('akta_nikah')
    .delete()
    .eq('id', id);

  if (error) throw error;
  return true;
};

// Hapus banyak data berdasarkan array ID
export const deleteManyAktaNikah = async (ids) => {
  const { error } = await supabase
    .from('akta_nikah')
    .delete()
    .in('id', ids);

  if (error) throw error;
  return true;
};
