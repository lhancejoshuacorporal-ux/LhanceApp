import React, { useState, useEffect } from 'react';
import { createShip, updateShip } from '../api/api';

const ShipForm = ({ ship, onSave, onCancel }) => {
    const [formData, setFormData] = useState({
        name: '',
        type: '',
        capacity: '',
        registry: '',
    });

    useEffect(() => {
        if (ship) {
            setFormData({
                name: ship.name,
                type: ship.type,
                capacity: ship.capacity,
                registry: ship.registry,
            });
        }
    }, [ship]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (ship) {
                await updateShip(ship.id, formData);
            } else {
                await createShip(formData);
            }
            onSave();
        } catch (err) {
            console.error('Error saving ship', err);
        }
    };

    return (
        <div className="p-4 border rounded-lg bg-gray-50 max-w-md mx-auto">
            <h2 className="text-2xl font-bold mb-4">{ship ? 'Edit Ship' : 'Add New Ship'}</h2>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <input
                    type="text"
                    name="name"
                    placeholder="Ship Name"
                    value={formData.name}
                    onChange={handleChange}
                    className="p-2 border rounded"
                    required
                />
                <input
                    type="text"
                    name="type"
                    placeholder="Type (e.g., Cargo, Tanker)"
                    value={formData.type}
                    onChange={handleChange}
                    className="p-2 border rounded"
                />
                <input
                    type="number"
                    name="capacity"
                    placeholder="Capacity (TEU)"
                    value={formData.capacity}
                    onChange={handleChange}
                    className="p-2 border rounded"
                />
                <input
                    type="text"
                    name="registry"
                    placeholder="Registry (e.g., Panama)"
                    value={formData.registry}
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

export default ShipForm;
