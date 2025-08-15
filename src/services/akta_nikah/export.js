
import * as XLSX from 'xlsx';
import { saveAs } from 'file-saver';
import toast from 'react-hot-toast';
import { supabase } from '../../supabaseClient';

    const formatTanggal = (tanggal) => {
        if (!tanggal) return "";
        const date = new Date(tanggal);
        return date.toLocaleDateString("id-ID", {
            day: "2-digit",
            month: "long",
            year: "numeric",
        });
    };


const exportToExcel = async () => {
  try {
    // 1. Ambil semua data dari Supabase
    const { data, error } = await supabase
      .from('akta_nikah') // ganti nama tabel kamu
      .select('*');

    if (error) {
      toast.error("Gagal mengambil data: " + error.message);
      return;
    }

    if (!data || data.length === 0) {
      toast.error("Tidak ada data untuk di-download");
      return;
    }

    // 2. Format data supaya header Excel lebih rapi
    const formattedData = data.map((item) => ({
      "Tanggal Nikah": formatTanggal(item.tanggal_nikah),
      "Nama Suami": item.nama_suami,
      "TTL Suami": item.ttl_suami,
      "Nama Ayah Suami": item.nama_ayah_suami,
      "Nama Ibu Suami": item.nama_ibu_suami,
      "Nama Istri": item.nama_istri,
      "TTL Istri": item.ttl_istri,
      "Nama Ayah Istri": item.nama_ayah_istri,
      "Nama Ibu Istri": item.nama_ibu_istri,
    }));

    // 3. Buat worksheet
    const worksheet = XLSX.utils.json_to_sheet(formattedData);

    // 4. Set kolom fit content
    const colWidths = Object.keys(formattedData[0]).map((key) => ({
      wch: Math.max(
        key.length,
        ...formattedData.map((row) => (row[key] ? row[key].toString().length : 0))
      ) + 2,
    }));
    worksheet['!cols'] = colWidths;

    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Data Pernikahan");

    // 5. Export ke Excel
    const excelBuffer = XLSX.write(workbook, {
      bookType: "xlsx",
      type: "array",
    });
    const dataBlob = new Blob([excelBuffer], { type: "application/octet-stream" });
    saveAs(dataBlob, `akta_pernikahan_kua_purwokerto_timur.xlsx`);
    
    toast.success("Data berhasil di-download!");

  } catch (err) {
    console.error(err);
    toast.error("Terjadi kesalahan saat export data");
  }
};



export { exportToExcel };