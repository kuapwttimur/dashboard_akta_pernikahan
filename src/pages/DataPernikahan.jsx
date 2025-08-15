import React, { useState, useEffect } from 'react';
import { Button, Table, Select, Pagination, DatePicker } from 'antd';
import { useQuery } from '@tanstack/react-query';
import { readAktaNikah } from '../services/akta_nikah/read';
import LoadingPage from '../component/LoadingPage';
import CreateAktaPernikahanModal from '../modal/CreateAktaPernikahanModal';
import EditAktaPernikahanModal from '../modal/EditAktaPernikahanModal';
import ConfirmationModal from '../modal/ConfirmationModal';
import { deleteAktaNikahById, deleteManyAktaNikah } from '../services/akta_nikah/delete';
import { Toaster, toast } from 'react-hot-toast';
import moment from 'moment';
import { exportToExcel } from '../services/akta_nikah/export';


const formatTanggal = (tanggal) => {
  if (!tanggal) return "";
  const date = new Date(tanggal);
  return date.toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
};

const DataPernikahan = () => {
  const [selectedRowKeys, setSelectedRowKeys] = useState([]);
  const [createModal, setCreateModal] = useState(false);
  const [editModal, setEditModal] = useState(false);
  const [editData, setEditData] = useState(null);
  const [confirmModal, setConfirmModal] = useState(false);
  const [deleteTargetIds, setDeleteTargetIds] = useState([]);
  const [dateRange, setDateRange] = useState([null, null]); // [startDate, endDate]
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [searchInput, setSearchInput] = useState(""); // input user
  const [searchQuery, setSearchQuery] = useState(""); // query yang dipakai di API








  // Query dengan key yang lebih aman untuk null dateRange
  const { data, isLoading, refetch } = useQuery({
    queryKey: [
      'akta_nikah',
      page,
      limit,
      searchQuery,
      dateRange[0]?.format('YYYY-MM-DD') || null,
      dateRange[1]?.format('YYYY-MM-DD') || null
    ],
    queryFn: () =>
      readAktaNikah({
        page,
        limit,
        searchQuery,
        startDate: dateRange[0] ? dateRange[0].format('YYYY-01-01') : undefined,
        endDate: dateRange[1] ? dateRange[1].format('YYYY-12-31') : undefined,
      }),
    keepPreviousData: true,
  });


  // Reset halaman saat dateRange berubah


  const handleEdit = (record) => {
    setEditData(record);
    setEditModal(true);
  };

  const handleDelete = async () => {
    try {
      if (deleteTargetIds.length === 1) {
        await deleteAktaNikahById(deleteTargetIds[0]);
      } else {
        await deleteManyAktaNikah(deleteTargetIds);
      }
      toast.success("Data berhasil dihapus");
      setDeleteTargetIds([]);
      setSelectedRowKeys([]);
      refetch();
    } catch (err) {
      console.error(err);
      toast.error("Gagal menghapus data");
    } finally {
      setConfirmModal(false);
    }
  };

  const confirmDelete = (ids) => {
    setDeleteTargetIds(ids);
    setConfirmModal(true);
  };

  const rowSelection = {
    selectedRowKeys,
    onChange: setSelectedRowKeys,
  };

  const columns = [
    {
      title: 'No',
      key: 'no',
      render: (_, __, index) => (page - 1) * limit + index + 1,
      width: 60,
    },
    { title: 'Tanggal Nikah', dataIndex: 'tanggal_nikah', render: formatTanggal },
    { title: 'Nama Suami', dataIndex: 'nama_suami' },
    { title: 'TTL Suami', dataIndex: 'ttl_suami' },
    { title: 'Nama Ayah Suami', dataIndex: 'nama_ayah_suami' },
    { title: 'Nama Ibu Suami', dataIndex: 'nama_ibu_suami' },
    { title: 'Nama Istri', dataIndex: 'nama_istri' },
    { title: 'TTL Istri', dataIndex: 'ttl_istri' },
    { title: 'Nama Ayah Istri', dataIndex: 'nama_ayah_istri' },
    { title: 'Nama Ibu Istri', dataIndex: 'nama_ibu_istri' },
    {
      title: 'Action',
      key: 'action',
      render: (_, record) => (
        <div className='flex gap-2'>
          <Button color='cyan' variant='solid' size="small" onClick={() => handleEdit(record)}>
            Edit
          </Button>
          <Button
            color="danger"
            variant='solid'
            size="small"
            onClick={() => confirmDelete([record.id])}
          >
            Delete
          </Button>
        </div>
      ),
    },
  ];

  useEffect(() => {
    setPage(1);
    refetch();
  }, [searchQuery, dateRange]);


  if (isLoading) return <LoadingPage />;

  return (
    <div className='flex flex-col gap-4'>
      <div className='flex items-center justify-between gap-4'>
        {/* Area kiri: Delete Selected */}
        <div>
          {selectedRowKeys.length > 0 && (
            <Button
              color="danger"
              variant='solid'
              onClick={() => confirmDelete(selectedRowKeys)}
            >
              Delete Selected ({selectedRowKeys.length})
            </Button>
          )}
        </div>

        {/* Area tengah: filter + search */}
        <div className='flex  items-center gap-2'>
          <div className='flex flex-col items-center gap-1'>
            <h1 className='text-md font-light text-slate-700'>Tahun Nikah</h1>
            <DatePicker.RangePicker
              picker="year"
              value={dateRange}
              onChange={(dates) => setDateRange(dates || [null, null])}
              allowClear
            />
          </div>

          <div className='flex items-center gap-2 mt-auto'>
            <input
              type="text"
              placeholder="Cari nama suami/istri..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              className='border border-slate-300 px-2 py-1 rounded'
            />
            <Button
              color='primary'
              variant='solid'
              onClick={() => {
                setSearchQuery(searchInput);
                setPage(1);
              }}
            >
              Search
            </Button>
          </div>
        </div>


        <div className='flex gap-2 items-center mt-auto'>
          <Button color='green' variant='solid' onClick={() => exportToExcel(data?.data)}>
            Download Excel
          </Button>


          {/* Area kanan: Tambah Data */}
          <Button color='primary' variant='solid' className='' onClick={() => setCreateModal(true)}>
            Tambah Data
          </Button>
        </div>

      </div>



      <Table
        rowSelection={rowSelection}
        columns={columns}
        dataSource={data?.data || []}
        rowKey="id"
        pagination={false}
      />

      <div className="flex justify-between items-center mt-2">
        <div>
          <span>Rows per page: </span>
          <Select
            value={limit}
            onChange={(val) => { setLimit(val); setPage(1); }}
            options={[
              { value: 10, label: '10' },
              { value: 20, label: '20' },
              { value: 50, label: '50' },
              { value: 100, label: '100' },
              { value: 1000, label: '1000' },
            ]}
            style={{ width: 80 }}
          />
        </div>

        <Pagination
          current={page}
          pageSize={limit}
          total={data?.total || 0}
          onChange={(p) => setPage(p)}
          showSizeChanger={false}
        />
      </div>

      {createModal && (
        <CreateAktaPernikahanModal
          isModalOpen={createModal}
          onCancel={() => setCreateModal(false)}
          refetch={refetch}
        />
      )}

      {editModal && (
        <EditAktaPernikahanModal
          isModalOpen={editModal}
          onCancel={() => {
            setEditModal(false);
            setEditData(null);
          }}
          refetch={refetch}
          defaultValues={editData}
        />
      )}

      <ConfirmationModal
        isOpen={confirmModal}
        title="Hapus Data"
        message={`Apakah Anda yakin ingin menghapus ${deleteTargetIds.length} data?`}
        onConfirm={handleDelete}
        onCancel={() => setConfirmModal(false)}
      />

      <Toaster position='top-center' />
    </div>
  );
};

export default DataPernikahan;
