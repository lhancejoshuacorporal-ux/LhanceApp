import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

export const getShips = () => axios.get(`${API_URL}/ships`);
export const getShip = (id) => axios.get(`${API_URL}/ships/${id}`);
export const createShip = (ship) => axios.post(`${API_URL}/ships`, ship);
export const updateShip = (id, ship) => axios.put(`${API_URL}/ships/${id}`, ship);
export const deleteShip = (id) => axios.delete(`${API_URL}/ships/${id}`);

// Routes
export const getRoutes = () => axios.get(`${API_URL}/routes`);
export const getRoute = (id) => axios.get(`${API_URL}/routes/${id}`);
export const createRoute = (route) => axios.post(`${API_URL}/routes`, route);
export const updateRoute = (id, route) => axios.put(`${API_URL}/routes/${id}`, route);
export const deleteRoute = (id) => axios.delete(`${API_URL}/routes/${id}`);

// Schedules
export const getSchedules = () => axios.get(`${API_URL}/schedules`);
export const createSchedule = (schedule) => axios.post(`${API_URL}/schedules`, schedule);
export const updateSchedule = (id, schedule) => axios.put(`${API_URL}/schedules/${id}`, schedule);
export const deleteSchedule = (id) => axios.delete(`${API_URL}/schedules/${id}`);


