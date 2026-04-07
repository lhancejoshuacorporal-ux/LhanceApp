import React, { useEffect, useState } from 'react';
import { getShips, deleteShip } from '../api/api';
import { Trash2, Edit, Plus } from 'lucide-react';

const ShipList = ({ onEdit, onAdd }) => {
    const [ships, setShips] = useState([]);

    useEffect(() => {
        fetchShips();
    }, []);

    const fetchShips = async () => {
        try {
            const res = await getShips();
            setShips(res.data);
        } catch (err) {
            console.error('Error fetching ships', err);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this ship?')) {
            try {
                await deleteShip(id);
                fetchShips();
            } catch (err) {
                console.error('Error deleting ship', err);
            }
        }
    };

    return (
        <div className="p-4">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold">Ships</h2>
                <button
                    onClick={onAdd}
                    className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
                >
                    <Plus size={18} /> Add Ship
                </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {ships.map((ship) => (
                    <div key={ship.id} className="border p-4 rounded-lg shadow-sm bg-white">
                        <h3 className="text-xl font-semibold">{ship.name}</h3>
                        <p className="text-gray-600">Type: {ship.type}</p>
                        <p className="text-gray-600">Capacity: {ship.capacity} TEU</p>
                        <p className="text-gray-600">Registry: {ship.registry}</p>
                        <div className="mt-4 flex gap-2">
                            <button
                                onClick={() => onEdit(ship)}
                                className="flex items-center gap-1 text-blue-600 hover:text-blue-800"
                            >
                                <Edit size={16} /> Edit
                            </button>
                            <button
                                onClick={() => handleDelete(ship.id)}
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

export default ShipList;
