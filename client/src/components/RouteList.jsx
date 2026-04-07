import React, { useEffect, useState } from 'react';
import { getRoutes, deleteRoute } from '../api/api';
import { Trash2, Edit, Plus, MapPin } from 'lucide-react';

const RouteList = ({ onEdit, onAdd }) => {
    const [routes, setRoutes] = useState([]);

    useEffect(() => {
        fetchRoutes();
    }, []);

    const fetchRoutes = async () => {
        try {
            const res = await getRoutes();
            setRoutes(res.data);
        } catch (err) {
            console.error('Error fetching routes', err);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this route?')) {
            try {
                await deleteRoute(id);
                fetchRoutes();
            } catch (err) {
                console.error('Error deleting route', err);
            }
        }
    };

    return (
        <div className="p-4">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold">Routes</h2>
                <button
                    onClick={onAdd}
                    className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
                >
                    <Plus size={18} /> Add Route
                </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {routes.map((route) => (
                    <div key={route.id} className="border p-4 rounded-lg shadow-sm bg-white">
                        <div className="flex items-center gap-2 text-xl font-semibold mb-2">
                            <MapPin size={20} className="text-blue-600" />
                            <span>{route.origin} → {route.destination}</span>
                        </div>
                        <p className="text-gray-600">Duration: {route.duration_days} days</p>
                        <div className="mt-4 flex gap-2">
                            <button
                                onClick={() => onEdit(route)}
                                className="flex items-center gap-1 text-blue-600 hover:text-blue-800"
                            >
                                <Edit size={16} /> Edit
                            </button>
                            <button
                                onClick={() => handleDelete(route.id)}
                                className="flex items-center gap-1 text-red-600 hover:text-red-800"
                            >
                                <Trash2 size={16} /> Delete
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default RouteList;
