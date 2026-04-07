import React, { useState, useEffect } from 'react';
import { createSchedule, updateSchedule, getShips, getRoutes } from '../api/api';

const ScheduleForm = ({ schedule, onSave, onCancel }) => {
    const [ships, setShips] = useState([]);
    const [routes, setRoutes] = useState([]);
    const [formData, setFormData] = useState({
        ship_id: '',
        route_id: '',
        departure_at: '',
        arrival_at: '',
    });

    useEffect(() => {
        fetchData();
        if (schedule) {
            setFormData({
                ship_id: schedule.ship_id,
                route_id: schedule.route_id,
                departure_at: schedule.departure_at ? new Date(schedule.departure_at).toISOString().slice(0, 16) : '',
                arrival_at: schedule.arrival_at ? new Date(schedule.arrival_at).toISOString().slice(0, 16) : '',
            });
        }
    }, [schedule]);

    const fetchData = async () => {
        try {
            const [shipsRes, routesRes] = await Promise.all([getShips(), getRoutes()]);
            setShips(shipsRes.data);
            setRoutes(routesRes.data);
        } catch (err) {
            console.error('Error fetching data for schedule form', err);
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (schedule) {
                await updateSchedule(schedule.id, formData);
            } else {
                await createSchedule(formData);
            }
            onSave();
        } catch (err) {
            console.error('Error saving schedule', err);
        }
    };

    return (
        <div className="p-4 border rounded-lg bg-gray-50 max-w-md mx-auto">
            <h2 className="text-2xl font-bold mb-4">{schedule ? 'Edit Schedule' : 'Add New Schedule'}</h2>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700">Ship</label>
                    <select
                        name="ship_id"
                        value={formData.ship_id}
                        onChange={handleChange}
                        className="p-2 border rounded w-full"
                        required
                    >
                        <option value="">Select Ship</option>
                        {ships.map((ship) => (
                            <option key={ship.id} value={ship.id}>{ship.name}</option>
                        ))}
                    </select>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Route</label>
                    <select
                        name="route_id"
                        value={formData.route_id}
                        onChange={handleChange}
                        className="p-2 border rounded w-full"
                        required
                    >
                        <option value="">Select Route</option>
                        {routes.map((route) => (
                            <option key={route.id} value={route.id}>{route.origin} → {route.destination}</option>
                        ))}
                    </select>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Departure</label>
                    <input
                        type="datetime-local"
                        name="departure_at"
                        value={formData.departure_at}
                        onChange={handleChange}
                        className="p-2 border rounded w-full"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Arrival</label>
                    <input
                        type="datetime-local"
                        name="arrival_at"
                        value={formData.arrival_at}
                        onChange={handleChange}
                        className="p-2 border rounded w-full"
                    />
                </div>
                <div className="flex gap-2">
                    <button
                        type="submit"
                        className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 w-full"
                    >
                        Save
                    </button>
                    <button
                        type="button"
                        onClick={onCancel}
                        className="bg-gray-400 text-white px-4 py-2 rounded-md hover:bg-gray-500 w-full"
                    >
                        Cancel
                    </button>
                </div>
            </form>
        </div>
    );
};

export default ScheduleForm;
