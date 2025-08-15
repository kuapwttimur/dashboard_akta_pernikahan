import { Modal, Form, Input, DatePicker, Button, Row, Col } from 'antd';
import locale from 'antd/es/date-picker/locale/id_ID';
import React, { useEffect, useState } from 'react';
import { updateAktaNikah } from '../services/akta_nikah/update';
import toast from 'react-hot-toast';
import dayjs from 'dayjs';
import 'dayjs/locale/id';

dayjs.locale('id');

// Format tanggal yang kita izinkan
const dateFormats = ["YYYY-MM-DD", "DD-MM-YYYY", "DD MMMM YYYY"];

// Fungsi parsing tanggal
const parseDate = (value) => {
  if (!value) return null;
  if (dayjs.isDayjs(value)) return value;

  // Cek format yang diizinkan secara strict
  for (let fmt of dateFormats) {
    if (dayjs(value, fmt, true).isValid()) {
      return dayjs(value, fmt);
    }
  }

  // Fallback parse bebas
  if (dayjs(value).isValid()) {
    return dayjs(value);
  }

  return null;
};

// Validasi tanggal
const validateDate = (_, value) => {
  if (!value) return Promise.reject("Tanggal tidak boleh kosong");

  const valStr = typeof value === "string" ? value : value?.format("DD-MM-YYYY");

  const isValid = dateFormats.some(fmt => dayjs(valStr, fmt, true).isValid());
  return isValid ? Promise.resolve() : Promise.reject("Format tanggal tidak valid");
};

const EditAktaPernikahanModal = ({ isModalOpen, onCancel, refetch, defaultValues }) => {
  const [form] = Form.useForm();
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Set nilai default saat modal dibuka
  useEffect(() => {
    if (defaultValues) {
      const [tempatSuami, tanggalSuami] = defaultValues.ttl_suami?.split(", ") || ["", ""];
      const [tempatIstri, tanggalIstri] = defaultValues.ttl_istri?.split(", ") || ["", ""];

      form.setFieldsValue({
        ...defaultValues,
        tanggal_nikah: parseDate(defaultValues.tanggal_nikah),
        tempat_lahir_suami: tempatSuami,
        tanggal_lahir_suami: parseDate(tanggalSuami),
        tempat_lahir_istri: tempatIstri,
        tanggal_lahir_istri: parseDate(tanggalIstri)
      });
    }
  }, [defaultValues, form]);

  // Handler submit form
  const handleSubmit = async (values) => {
    setIsSubmitting(true);

    const ttl_suami = values.tempat_lahir_suami && values.tanggal_lahir_suami
      ? `${values.tempat_lahir_suami}, ${parseDate(values.tanggal_lahir_suami).format("DD MMMM YYYY")}`
      : "";

    const ttl_istri = values.tempat_lahir_istri && values.tanggal_lahir_istri
      ? `${values.tempat_lahir_istri}, ${parseDate(values.tanggal_lahir_istri).format("DD MMMM YYYY")}`
      : "";

    const formattedValues = {
      ...values,
      tanggal_nikah: parseDate(values.tanggal_nikah)?.format("YYYY-MM-DD") || null,
      ttl_suami,
      ttl_istri
    };

    // Hapus field terpisah
    delete formattedValues.tempat_lahir_suami;
    delete formattedValues.tanggal_lahir_suami;
    delete formattedValues.tempat_lahir_istri;
    delete formattedValues.tanggal_lahir_istri;

    try {
      await updateAktaNikah(defaultValues.id, formattedValues);
      toast.success("Data berhasil diperbarui");
      refetch();
      onCancel();
    } catch (error) {
      console.error(error);
      toast.error("Gagal mengupdate data");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Komponen DatePicker custom untuk parsing manual
  const CustomDatePicker = ({ name }) => (
    <Form.Item name={name} rules={[{ validator: validateDate }]}>
      <DatePicker
        locale={locale}
        allowClear={false}
        inputReadOnly={false}
        format="DD-MM-YYYY"
        style={{ width: '100%' }}
        onBlur={(e) => {
          const parsed = parseDate(e.target.value);
          if (parsed) {
            form.setFieldValue(name, parsed);
          }
        }}
        onChange={(date, dateString) => {
          const parsed = parseDate(dateString);
          form.setFieldValue(name, parsed);
        }}
      />
    </Form.Item>
  );

  return (
    <Modal
      title="Edit Data Akta Pernikahan"
      open={isModalOpen}
      onCancel={() => {
        form.resetFields();
        onCancel();
      }}
      footer={false}
      width={800}
    >
      <Form form={form} layout="vertical" onFinish={handleSubmit}>
        <Form.Item label="Tanggal Nikah" name="tanggal_nikah" rules={[{ validator: validateDate }]}>
          <CustomDatePicker name="tanggal_nikah" />
        </Form.Item>

        <Row gutter={16}>
          {/* Kolom Kiri - Suami */}
          <Col span={12}>
            <Form.Item name="nama_suami" label="Nama Suami" rules={[{ required: true }]}>
              <Input />
            </Form.Item>

            <Row gutter={8}>
              <Col span={14}>
                <Form.Item name="tempat_lahir_suami" label="Tempat Lahir Suami" rules={[{ required: true }]}>
                  <Input />
                </Form.Item>
              </Col>
              <Col span={10}>
                <Form.Item label="Tanggal Lahir Suami" name="tanggal_lahir_suami" rules={[{ validator: validateDate }]}>
                  <CustomDatePicker name="tanggal_lahir_suami" />
                </Form.Item>
              </Col>
            </Row>

            <Form.Item name="nama_ayah_suami" label="Nama Ayah Suami" rules={[{ required: true }]}>
              <Input />
            </Form.Item>

            <Form.Item name="nama_ibu_suami" label="Nama Ibu Suami" rules={[{ required: true }]}>
              <Input />
            </Form.Item>
          </Col>

          {/* Kolom Kanan - Istri */}
          <Col span={12}>
            <Form.Item name="nama_istri" label="Nama Istri" rules={[{ required: true }]}>
              <Input />
            </Form.Item>

            <Row gutter={8}>
              <Col span={14}>
                <Form.Item name="tempat_lahir_istri" label="Tempat Lahir Istri" rules={[{ required: true }]}>
                  <Input />
                </Form.Item>
              </Col>
              <Col span={10}>
                <Form.Item label="Tanggal Lahir Istri" name="tanggal_lahir_istri" rules={[{ validator: validateDate }]}>
                  <CustomDatePicker name="tanggal_lahir_istri" />
                </Form.Item>
              </Col>
            </Row>

            <Form.Item name="nama_ayah_istri" label="Nama Ayah Istri" rules={[{ required: true }]}>
              <Input />
            </Form.Item>

            <Form.Item name="nama_ibu_istri" label="Nama Ibu Istri" rules={[{ required: true }]}>
              <Input />
            </Form.Item>
          </Col>
        </Row>

        <div className="flex justify-end gap-2">
          <Button onClick={() => { form.resetFields(); onCancel(); }}>
            Cancel
          </Button>
          <Button disabled={isSubmitting} loading={isSubmitting} type="primary" htmlType="submit">
            Update
          </Button>
        </div>
      </Form>
    </Modal>
  );
};

export default EditAktaPernikahanModal;
