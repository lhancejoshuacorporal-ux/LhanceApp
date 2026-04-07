import React, { useState, useEffect } from 'react';
import { createRoute, updateRoute } from '../api/api';

const RouteForm = ({ route, onSave, onCancel }) => {
    const [formData, setFormData] = useState({
        origin: '',
        destination: '',
        duration_days: '',
    });

    useEffect(() => {
        if (route) {
            setFormData({
                origin: route.origin,
                destination: route.destination,
                duration_days: route.duration_days,
            });
        }
    }, [route]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (route) {
                await updateRoute(route.id, formData);
            } else {
                await createRoute(formData);
            }
            onSave();
        } catch (err) {
            console.error('Error saving route', err);
        }
    };

    return (
        <div className="p-4 border rounded-lg bg-gray-50 max-w-md mx-auto">
            <h2 className="text-2xl font-bold mb-4">{route ? 'Edit Route' : 'Add New Route'}</h2>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <input
                    type="text"
                    name="origin"
                    placeholder="Origin (e.g., Shanghai)"
                    value={formData.origin}
                    onChange={handleChange}
                    className="p-2 border rounded"
                    required
                />
                <input
                    type="text"
                    name="destination"
                    placeholder="Destination (e.g., Los Angeles)"
                    value={formData.destination}
                    onChange={handleChange}
                    className="p-2 border rounded"
                    required
                />
                <input
                    type="number"
                    name="duration_days"
                    placeholder="Duration (Days)"
                    value={formData.duration_days}
                    onChange={handleChange}
                    className="p-2 border rounded"
                />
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

export default RouteForm;
