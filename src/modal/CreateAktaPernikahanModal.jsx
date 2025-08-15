import { Modal, Form, Input, DatePicker, Button, Row, Col } from 'antd';
import locale from 'antd/es/date-picker/locale/id_ID';
import React, { useState } from 'react';
import { createAktaNikah } from '../services/akta_nikah/create';
import toast from 'react-hot-toast';
import dayjs from 'dayjs';
import 'dayjs/locale/id';

dayjs.locale('id');

const CreateAktaPernikahanModal = ({ isModalOpen, onCancel, refetch }) => {
  const [form] = Form.useForm();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const dateFormats = ["DD-MM-YYYY", "DD MMMM YYYY"];

  const parseDate = (value) => {
    if (!value) return null;
    if (dayjs.isDayjs(value)) return value;
    for (let fmt of dateFormats) {
      if (dayjs(value, fmt, true).isValid()) {
        return dayjs(value, fmt);
      }
    }
    return null;
  };

  const validateDate = (_, value) => {
    if (!value) return Promise.reject("Tanggal tidak boleh kosong");
    const valStr = typeof value === "string" ? value : value?.format(dateFormats[0]);
    const isValid = dateFormats.some(fmt => dayjs(valStr, fmt, true).isValid());
    return isValid ? Promise.resolve() : Promise.reject("Format tanggal tidak valid (gunakan DD-MM-YYYY atau DD MMMM YYYY)");
  };

  const handleDateBlur = (fieldName) => (e) => {
    const rawValue = e.target.value?.trim();
    if (!rawValue) return;
    const parsed = parseDate(rawValue);
    if (parsed) {
      form.setFieldsValue({
        [fieldName]: parsed
      });
    }
  };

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

    delete formattedValues.tempat_lahir_suami;
    delete formattedValues.tanggal_lahir_suami;
    delete formattedValues.tempat_lahir_istri;
    delete formattedValues.tanggal_lahir_istri;

    try {
      await createAktaNikah(formattedValues);
      form.resetFields();
      refetch();
      onCancel();
      toast.success("Data Akta Pernikahan berhasil ditambahkan");
    } catch (error) {
      console.error("Error insert:", error.message);
      toast.error("Gagal menambahkan data, silakan coba lagi");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal
      title="Tambah Data Akta Pernikahan"
      open={isModalOpen}
      onCancel={() => {
        form.resetFields();
        onCancel();
      }}
      footer={false}
      width={800}
    >
      <Form form={form} layout="vertical" onFinish={handleSubmit}>
        <Form.Item
          name="tanggal_nikah"
          label="Tanggal Nikah"
          rules={[{ validator: validateDate }]}
        >
          <DatePicker
            format="DD-MM-YYYY"
            locale={locale}
            allowClear={false}
            onBlur={handleDateBlur("tanggal_nikah")}
          />
        </Form.Item>

        <Row gutter={16}>
          {/* Kolom Kiri - Suami */}
          <Col span={12}>
            <Form.Item name="nama_suami" label="Nama Suami" rules={[{ required: true, message: 'Nama suami wajib diisi' }]}>
              <Input />
            </Form.Item>

            <Row gutter={8}>
              <Col span={14}>
                <Form.Item name="tempat_lahir_suami" label="Tempat Lahir Suami" rules={[{ required: true, message: 'Tempat lahir wajib diisi' }]}>
                  <Input />
                </Form.Item>
              </Col>
              <Col span={10}>
                <Form.Item
                  name="tanggal_lahir_suami"
                  label="Tanggal Lahir Suami"
                  rules={[{ validator: validateDate }]}
                >
                  <DatePicker
                    format="DD-MM-YYYY"
                    locale={locale}
                    allowClear={false}
                    onBlur={handleDateBlur("tanggal_lahir_suami")}
                  />
                </Form.Item>
              </Col>
            </Row>

            <Form.Item name="nama_ayah_suami" label="Nama Ayah Suami" rules={[{ required: true, message: 'Nama ayah suami wajib diisi' }]}>
              <Input />
            </Form.Item>

            <Form.Item name="nama_ibu_suami" label="Nama Ibu Suami" rules={[{ required: true, message: 'Nama ibu suami wajib diisi' }]}>
              <Input />
            </Form.Item>
          </Col>

          {/* Kolom Kanan - Istri */}
          <Col span={12}>
            <Form.Item name="nama_istri" label="Nama Istri" rules={[{ required: true, message: 'Nama istri wajib diisi' }]}>
              <Input />
            </Form.Item>

            <Row gutter={8}>
              <Col span={14}>
                <Form.Item name="tempat_lahir_istri" label="Tempat Lahir Istri" rules={[{ required: true, message: 'Tempat lahir wajib diisi' }]}>
                  <Input />
                </Form.Item>
              </Col>
              <Col span={10}>
                <Form.Item
                  name="tanggal_lahir_istri"
                  label="Tanggal Lahir Istri"
                  rules={[{ validator: validateDate }]}
                >
                  <DatePicker
                    format="DD-MM-YYYY"
                    locale={locale}
                    allowClear={false}
                    onBlur={handleDateBlur("tanggal_lahir_istri")}
                  />
                </Form.Item>
              </Col>
            </Row>

            <Form.Item name="nama_ayah_istri" label="Nama Ayah Istri" rules={[{ required: true, message: 'Nama ayah istri wajib diisi' }]}>
              <Input />
            </Form.Item>

            <Form.Item name="nama_ibu_istri" label="Nama Ibu Istri" rules={[{ required: true, message: 'Nama ibu istri wajib diisi' }]}>
              <Input />
            </Form.Item>
          </Col>
        </Row>

        {/* Tombol */}
        <div className="flex justify-end gap-2">
          <Button onClick={() => { form.resetFields(); onCancel(); }}>
            Cancel
          </Button>
          <Button disabled={isSubmitting} loading={isSubmitting} type="primary" htmlType="submit">
            Submit
          </Button>
        </div>
      </Form>
    </Modal>
  );
};

export default CreateAktaPernikahanModal;
