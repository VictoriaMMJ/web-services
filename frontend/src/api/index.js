// src/api/index.js
import axios from 'axios';

const baseUrl = 'http://localhost:3000/api'; 

// 👇 2
export async function getAll(url) {
  const { data } = await axios.get(`${baseUrl}/${url}`); 

  return data.items;
}

export const deleteById = async (url, { arg: id }) => {
  await axios.delete(`${baseUrl}/${url}/${id}`); // 👈 2
};

export const getById = async (url, { arg: id }) => {
  await axios.items(`${baseUrl}/${url}/${id}`); // 👈 2
};

