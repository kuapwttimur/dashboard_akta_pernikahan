// services/akta_nikah/create.js
import { supabase } from "../../supabaseClient";

export const createAktaNikah = async (data) => {
  try {
    const { error } = await supabase
      .from("akta_nikah")
      .insert([data]);

    if (error) throw error;

    return true; // sukses
  } catch (err) {
    console.error("Gagal menambahkan data akta nikah:", err.message);
    throw err;
  }
};
import React, { useState } from 'react';